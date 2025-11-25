import { Resolver, Query, Mutation, Args, Int, ResolveField, Parent } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';
import { RecipeDraft } from './entities/recipe-draft.entity';
import { CurrentUser } from '@common/decorators/current-user-decorator';
import { User } from '@modules/users/entities/user.entity';
import { RecipeDraftsService } from './recipe-drafts.service';
import { CreateRecipeDraftDto } from './dto/create-recipe-draft.dto';
import { UpdateRecipeDraftDto } from './dto/update-recipe-draft.dto';
import { RecipeDraftForm } from './types/recipe-draft-form.type';

@UseGuards(JwtAuthGuard)
@Resolver(() => RecipeDraft)
export class RecipeDraftsResolver {
  constructor(private readonly recipeDraftsService: RecipeDraftsService) {}

  @Mutation(() => RecipeDraft)
  createRecipeDraft(
    @Args('input') input: CreateRecipeDraftDto,
    @CurrentUser() user: User,
  ): Promise<RecipeDraft> {
    return this.recipeDraftsService.create(input, user.id);
  }

  @Mutation(() => RecipeDraft)
  updateRecipeDraft(@Args('input') input: UpdateRecipeDraftDto): Promise<RecipeDraftForm> {
    return this.recipeDraftsService.update(input);
  }

  @Mutation(() => RecipeDraft)
  removeRecipeDraft(@Args('id', { type: () => Int }) id: number): Promise<RecipeDraft> {
    return this.recipeDraftsService.remove(id);
  }

  @Query(() => RecipeDraft, { name: 'recipeDraftForm' })
  getRecipeDraftForm(@Args('id') id: number): Promise<RecipeDraftForm> {
    return this.recipeDraftsService.getRecipeDraftFormById(id);
  }
}
