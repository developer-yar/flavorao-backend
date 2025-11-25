import { Resolver, Mutation, Args, Int, Query } from '@nestjs/graphql';
import { SubcategoriesRecipesService } from './subcategories-recipes.service';
import { SubcategoryRecipe } from './entities/subcategory-recipe.entity';
import { CreateSubcategoryRecipeInput } from './dto/create-subcategory-recipe.input';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';

@Resolver(() => SubcategoryRecipe)
export class SubcategoriesRecipesResolver {
  constructor(private readonly subcategoriesRecipesService: SubcategoriesRecipesService) {}

  @Mutation(() => SubcategoryRecipe)
  @UseGuards(JwtAuthGuard)
  createSubcategoryRecipe(
    @Args('createSubcategoryRecipeInput')
    createSubcategoryRecipeInput: CreateSubcategoryRecipeInput,
  ) {
    return this.subcategoriesRecipesService.create(createSubcategoryRecipeInput);
  }

  @Query(() => [SubcategoryRecipe], { name: 'subcategoriesRecipes' })
  @UseGuards(JwtAuthGuard)
  findAll() {
    return this.subcategoriesRecipesService.findAll();
  }

  @Mutation(() => Boolean)
  @UseGuards(JwtAuthGuard)
  removeSubcategoryRecipe(
    @Args('subcategoryId', { type: () => Int }) subcategoryId: number,
    @Args('recipeId', { type: () => Int }) recipeId: number,
  ) {
    return this.subcategoriesRecipesService.remove(subcategoryId, recipeId);
  }
}
