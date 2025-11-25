import { MiddlewareConsumer, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { GraphQLModule } from '@nestjs/graphql';
import * as redisStore from 'cache-manager-ioredis';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CacheModule } from '@nestjs/cache-manager';
import { ServeStaticModule } from '@nestjs/serve-static';
import { AuthModule } from '@modules/auth/auth.module';
import { UsersModule } from '@modules/users/users.module';
import { CategoriesModule } from '@modules/categories/categories.module';
import { SubcategoriesModule } from '@modules/subcategories/subcategories.module';
import { MeatTypesModule } from '@modules/meat-types/meat-types.module';
import { GarnishTypesModule } from '@modules/garnish-types/garnish-types.module';
import { MeasureUnitsModule } from '@modules/measure-units/measure-units.module';
import { RecipesModule } from '@modules/recipes/recipes.module';
import { NutritionValuesModule } from '@modules/nutrition-values/nutrition-values.module';
import { IngredientsModule } from '@modules/ingredients/ingredients.module';
import { StepsModule } from '@modules/steps/steps.module';
import { NotesModule } from '@modules/notes/notes.module';
import { FollowersModule } from '@modules/followers/followers.module';
import { LikesModule } from '@modules/likes/likes.module';
import { BookmarksModule } from '@modules/bookmarks/bookmarks.module';
import { CommentsModule } from '@modules/comments/comments.module';
import { SubcategoriesRecipesModule } from '@modules/subcategories-recipes/subcategories-recipes.module';
import { RecommendationsModule } from '@modules/recommendations/recommendations.module';
import { Bookmark } from '@modules/bookmarks/entities/bookmark.entity';
import { Category } from '@modules/categories/entities/category.entity';
import { Comment } from '@modules/comments/entities/comment.entity';
import { Follower } from '@modules/followers/entities/follower.entity';
import { GarnishType } from '@modules/garnish-types/entities/garnish-type.entity';
import { Ingredient } from '@modules/ingredients/entities/ingredient.entity';
import { MeasureUnit } from '@modules/measure-units/entities/measure-unit.entity';
import { MeatType } from '@modules/meat-types/entities/meat-type.entity';
import { Like } from '@modules/likes/entities/like.entity';
import { Note } from '@modules/notes/entities/note.entity';
import { NutritionValue } from '@modules/nutrition-values/entities/nutrition-value.entity';
import { Recommendation } from '@modules/recommendations/entities/recommendation.entity';
import { Recipe } from '@modules/recipes/entities/recipe.entity';
import { Step } from '@modules/steps/entities/step.entity';
import { Subcategory } from '@modules/subcategories/entities/subcategory.entity';
import { SubcategoryRecipe } from '@modules/subcategories-recipes/entities/subcategory-recipe.entity';
import { User } from '@modules/users/entities/user.entity';
import { ConfigurationModule } from './config/configuration.module';
import graphqlUploadExpress from 'graphql-upload/graphqlUploadExpress.mjs';
import { FileStorageModule } from '@file-storage/file-storage.module';
import { SnakeNamingStrategy } from 'typeorm-naming-strategies';
import { View } from '@modules/views/entities/view.entity';
import { AuthRestore } from '@modules/auth-restore/entities/auth-restore.entity';
import { UserAuth } from '@modules/user-auth/entities/user-auth.entity';
import { MailModule } from './mail/mail.module';
import { join } from 'path';
import { APP_FILTER } from '@nestjs/core';
import { HttpToGqlFilter } from '@common/filters/http-to-graphql.filter';
import { RecipeDraft } from '@modules/recipe-drafts/entities/recipe-draft.entity';
import { RecipeDraftsLoader } from './loaders/recipe-drafts-loader';

@Module({
  imports: [
    ConfigurationModule,
    GraphQLModule.forRootAsync<ApolloDriverConfig>({
      driver: ApolloDriver,
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        autoSchemaFile: true,
        playground: configService.getOrThrow<boolean>('gql_playground'),
        context: ({ req, res }) => ({ req, res }),
        uploads: false,
      }),
    }),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.getOrThrow<string>('postgres.host'),
        port: configService.getOrThrow<number>('postgres.port'),
        username: configService.getOrThrow<string>('postgres.user'),
        password: configService.getOrThrow<string>('postgres.password'),
        database: configService.getOrThrow<string>('postgres.db_name'),
        entities: [
          AuthRestore,
          Bookmark,
          Category,
          Comment,
          Follower,
          GarnishType,
          Ingredient,
          Like,
          MeasureUnit,
          MeatType,
          Note,
          NutritionValue,
          Recommendation,
          Recipe,
          RecipeDraft,
          Step,
          Subcategory,
          SubcategoryRecipe,
          View,
          User,
          UserAuth,
        ],
        migrations: ['./migrations/**/*.ts'],
        synchronize: true,
        namingStrategy: new SnakeNamingStrategy(),
      }),
    }),
    CacheModule.registerAsync({
      isGlobal: true,
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        store: redisStore,
        host: configService.getOrThrow<string>('redis.host'),
        port: configService.getOrThrow<number>('redis.port'),
        ttl: configService.getOrThrow('redis.cache_ttl'),
      }),
    }),
    ServeStaticModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => [
        {
          rootPath: join(__dirname, '..', configService.getOrThrow<string>('files.path')),
          serveRoot: configService.getOrThrow<string>('files.prefix'),
          serveStaticOptions: {
            index: false,
            redirect: false,
            fallthrough: false,
          },
        },
      ],
    }),
    FileStorageModule,
    MailModule,
    AuthModule,
    UsersModule,
    CategoriesModule,
    SubcategoriesModule,
    MeatTypesModule,
    GarnishTypesModule,
    MeasureUnitsModule,
    RecipesModule,
    NutritionValuesModule,
    IngredientsModule,
    StepsModule,
    NotesModule,
    FollowersModule,
    LikesModule,
    BookmarksModule,
    CommentsModule,
    SubcategoriesRecipesModule,
    RecommendationsModule,
  ],
  providers: [
    {
      provide: APP_FILTER,
      useClass: HttpToGqlFilter,
    },
  ],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(graphqlUploadExpress({ maxFileSize: 10_000_000, maxFiles: 5 }))
      .forRoutes('graphql');
  }
}
