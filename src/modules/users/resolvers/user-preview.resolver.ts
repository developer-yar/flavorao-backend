import { Resolver, Query, Mutation, Args, Int, ResolveField, Parent } from '@nestjs/graphql';
import { UsersService } from '../users.service';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';
import { UserPreview } from '../types/user-preview.type';

@UseGuards(JwtAuthGuard)
@Resolver(() => UserPreview)
export class UserPreviewResolver {
  constructor(private readonly usersService: UsersService) {}

  @Query(() => UserPreview, { name: 'userPreview' })
  getUserPreview(@Args('id', { type: () => Int }) id: number): Promise<UserPreview> {
    return this.usersService.findUserPreviewById(id);
  }

  @ResolveField(() => String, { name: 'avatarUrl', nullable: true })
  getAvatarUrl(@Parent() user: UserPreview) {
    return this.usersService.getAvatarUrl(user.avatarUrl);
  }
}
