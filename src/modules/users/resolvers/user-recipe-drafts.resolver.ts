import { Resolver, Query, Mutation, Args, Int, ResolveField, Parent } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';
import { RecipeDraftsService } from '@modules/recipe-drafts/recipe-drafts.service';
import { RecipeDraftPreviewPage } from '@modules/recipe-drafts/types/recipe-draft-page.type';
import { CurrentUser } from '@common/decorators/current-user-decorator';
import { User } from '../entities/user.entity';

@UseGuards(JwtAuthGuard)
@Resolver(() => RecipeDraftPreviewPage)
export class UserRecipeDraftsResolver {
  constructor(private readonly recipeDraftsService: RecipeDraftsService) {}

  @Query(() => RecipeDraftPreviewPage, { name: 'userRecipeDrafts' })
  getUserRecipeDrafts(
    @Args('page', { type: () => Int }) page: number,
    @Args('limit', { type: () => Int }) limit: number,
    @CurrentUser() user: User,
  ): Promise<RecipeDraftPreviewPage> {
    return this.recipeDraftsService.getRecipeDraftsByUserId(user.id, page, limit);
  }
}
