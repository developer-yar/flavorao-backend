import { Resolver, Query, Mutation, Args, Int, ResolveField, Parent } from '@nestjs/graphql';
import { UsersService } from '../users.service';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';
import { UserProfile } from '../types/user-profile.type';
import { RecipeDraftPreview } from '@modules/recipe-drafts/types/recipe-draft-preview';
import { RecipeDraftsService } from '@modules/recipe-drafts/recipe-drafts.service';

@UseGuards(JwtAuthGuard)
@Resolver(() => UserProfile)
export class UserProfileResolver {
  constructor(
    private readonly usersService: UsersService,
    private readonly recipeDraftsService: RecipeDraftsService,
  ) {}

  @Query(() => UserProfile, { name: 'userProfile' })
  getUserProfile(@Args('id', { type: () => Int }) id: number): Promise<UserProfile> {
    return this.usersService.findUserProfileById(id);
  }

  @ResolveField(() => String, { name: 'avatarUrl', nullable: true })
  getAvatarUrl(@Parent() user: UserProfile) {
    return this.usersService.getAvatarUrl(user.avatarUrl);
  }
}
