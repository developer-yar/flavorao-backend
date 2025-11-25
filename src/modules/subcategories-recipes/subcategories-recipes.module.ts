import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SubcategoriesRecipesResolver } from './subcategories-recipes.resolver';
import { SubcategoriesRecipesService } from './subcategories-recipes.service';
import { SubcategoryRecipe } from './entities/subcategory-recipe.entity';

@Module({
  imports: [TypeOrmModule.forFeature([SubcategoryRecipe])],
  providers: [SubcategoriesRecipesResolver, SubcategoriesRecipesService],
  exports: [SubcategoriesRecipesService],
})
export class SubcategoriesRecipesModule {}
