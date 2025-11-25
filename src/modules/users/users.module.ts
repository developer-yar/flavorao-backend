import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from './users.service';
import { User } from './entities/user.entity';
import { UserPreviewResolver } from './resolvers/user-preview.resolver';
import { UserProfileResolver } from './resolvers/user-profile.resolver';
import { BloggersResolver } from './resolvers/bloggers.resolver';
import { RecipeDraftsModule } from '@modules/recipe-drafts/recipe-drafts.module';
import { RecipesModule } from '@modules/recipes/recipes.module';
import { NotesModule } from '@modules/notes/notes.module';
import { FollowersModule } from '@modules/followers/followers.module';
import { BookmarksModule } from '@modules/bookmarks/bookmarks.module';
import { LikesModule } from '@modules/likes/likes.module';
import { UserRecipeDraftsResolver } from './resolvers/user-recipe-drafts.resolver';
import { UserRecipesResolver } from './resolvers/user-recipes.resolver';

@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
    RecipeDraftsModule,
    RecipesModule,
    NotesModule,
    FollowersModule,
    BookmarksModule,
    LikesModule,
  ],
  providers: [
    UserPreviewResolver,
    UserProfileResolver,
    UserRecipeDraftsResolver,
    UserRecipesResolver,
    BloggersResolver,
    UsersService,
  ],
  exports: [UsersService],
})
export class UsersModule {}
