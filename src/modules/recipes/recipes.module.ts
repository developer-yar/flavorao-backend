import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RecipesResolver } from './recipes.resolver';
import { RecipesService } from './recipes.service';
import { Recipe } from './entities/recipe.entity';
import { Like } from '@modules/likes/entities/like.entity';
import { Bookmark } from '@modules/bookmarks/entities/bookmark.entity';
import { View } from '@modules/views/entities/view.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Recipe, Like, Bookmark, View])],
  providers: [RecipesResolver, RecipesService],
  exports: [RecipesService],
})
export class RecipesModule {}
