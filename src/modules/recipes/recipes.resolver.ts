import { Resolver, Query, Mutation, Args, Int, ResolveField, Parent } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';
import { RecipesService } from './recipes.service';
import { Recipe } from './entities/recipe.entity';
import { CreateRecipeInput } from './dto/create-recipe.input';
import { UpdateRecipeInput } from './dto/update-recipe.input';
import { RecipeCounts } from './types/recipe-counts.type';
import { RecipePage } from './types/recipe-page.type';
import { Category } from '@modules/categories/entities/category.entity';
import { Subcategory } from '@modules/subcategories/entities/subcategory.entity';
import { RecipeRecommendedBy } from './types/recipe-recommended-by';
import { User } from '@modules/users/entities/user.entity';
import { CurrentUser } from '@common/decorators/current-user-decorator';
import { GetRecipesFilterDto } from './dto/get-recipes-filter.dto';

@UseGuards(JwtAuthGuard)
@Resolver(() => Recipe)
export class RecipesResolver {
  constructor(private readonly recipesService: RecipesService) {}

  @Mutation(() => Recipe)
  createRecipe(@Args('createRecipeInput') createRecipeInput: CreateRecipeInput): Promise<Recipe> {
    return this.recipesService.create(createRecipeInput);
  }

  @Mutation(() => Recipe)
  updateRecipe(@Args('updateRecipeInput') updateRecipeInput: UpdateRecipeInput): Promise<Recipe> {
    return this.recipesService.update(updateRecipeInput.id, updateRecipeInput);
  }

  @Mutation(() => Recipe)
  removeRecipe(@Args('id', { type: () => Int }) id: number): Promise<Recipe> {
    return this.recipesService.remove(id);
  }

  @Query(() => RecipePage, { name: 'recipes' })
  getRecipes(
    @Args('filter', { nullable: true }) filter?: GetRecipesFilterDto,
  ): Promise<RecipePage> {
    return this.recipesService.getRecipes(filter);
  }

  @Query(() => Recipe, { name: 'recipe' })
  getRecipe(@Args('id', { type: () => Int }) id: number): Promise<Recipe> {
    return this.recipesService.getRecipeById(id);
  }

  @ResolveField(() => String, { name: 'imageUrl', nullable: true })
  getImageUrl(@Parent() recipe: Recipe) {
    return this.recipesService.getImageUrl(recipe.imageUrl);
  }

  @ResolveField(() => RecipeCounts, { name: 'counts' })
  async getCountsField(@Parent() recipe: Recipe): Promise<RecipeCounts> {
    return this.recipesService.getCounts(recipe.id);
  }

  @ResolveField(() => String, { name: 'url' })
  async getUrlField(@Parent() recipe: Recipe): Promise<string> {
    return this.recipesService.getUrl(recipe.id, recipe.slug);
  }

  @ResolveField(() => [Category], { name: 'categories' })
  async getCategoriesField(@Parent() recipe: Recipe): Promise<Category[]> {
    return this.recipesService.getCategories(recipe.id);
  }

  @ResolveField(() => [Subcategory], { name: 'subcategories' })
  async getSubcategoriesField(@Parent() recipe: Recipe): Promise<Subcategory[]> {
    return this.recipesService.getSubcategories(recipe.id);
  }

  @ResolveField(() => RecipeRecommendedBy, { name: 'recommendedBy', nullable: true })
  async getRecommendedByField(@Parent() recipe: Recipe): Promise<RecipeRecommendedBy | null> {
    return this.recipesService.getRecommendedBy(recipe.id);
  }

  @ResolveField(() => User, { name: 'author' })
  async getAuthorField(@Parent() recipe: Recipe): Promise<User> {
    return recipe.user;
  }

  @ResolveField(() => Boolean, { name: 'isBookmarked' })
  async getIsBookmarked(@Parent() recipe: Recipe, @CurrentUser() user: User): Promise<Boolean> {
    return this.recipesService.getIsBookmarked(recipe.id, user.id);
  }

  @ResolveField(() => Boolean, { name: 'isLiked' })
  async getIsLiked(@Parent() recipe: Recipe, @CurrentUser() user: User): Promise<Boolean> {
    return this.recipesService.getIsLiked(recipe.id, user.id);
  }
}
