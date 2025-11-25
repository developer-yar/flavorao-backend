import { Resolver, Query, Mutation, Args, Int, ResolveField, Parent } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';
import { RecipePage } from '@modules/recipes/types/recipe-page.type';
import { RecipesService } from '@modules/recipes/recipes.service';
import { CurrentUser } from '@common/decorators/current-user-decorator';
import { User } from '../entities/user.entity';

@UseGuards(JwtAuthGuard)
@Resolver(() => RecipePage)
export class UserRecipesResolver {
  constructor(private readonly recipesService: RecipesService) {}

  @Query(() => RecipePage, { name: 'userRecipes' })
  getUserRecipes(
    @Args('page', { type: () => Int }) page: number,
    @Args('limit', { type: () => Int }) limit: number,
    @CurrentUser() user: User,
  ): Promise<RecipePage> {
    return this.recipesService.getRecipesByUserId(user.id, page, limit);
  }
}
