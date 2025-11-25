import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { FollowersService } from './followers.service';
import { Follower } from './entities/follower.entity';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';
import { ToggleFollowingDto } from './dto/toggle-following.dto';
import { CurrentUser } from '@common/decorators/current-user-decorator';
import { User } from '@modules/users/entities/user.entity';
import { ToggleFollowing } from './types/toggle-following.type';

@Resolver(() => Follower)
export class FollowersResolver {
  constructor(private readonly followersService: FollowersService) {}

  @Mutation(() => ToggleFollowing)
  @UseGuards(JwtAuthGuard)
  toggleFollowing(@Args('input') input: ToggleFollowingDto, @CurrentUser() user: User) {
    return this.followersService.toggleFollowing({
      followerId: user.id,
      followeeId: input.bloggerId,
    });
  }

  @Query(() => [Follower], { name: 'followers' })
  @UseGuards(JwtAuthGuard)
  findAll() {
    return this.followersService.findAll();
  }

  @Query(() => [Follower])
  @UseGuards(JwtAuthGuard)
  findFollowers(@Args('userId', { type: () => Int }) userId: number) {
    return this.followersService.findFollowers(userId);
  }

  @Query(() => [Follower])
  @UseGuards(JwtAuthGuard)
  findFollowing(@Args('userId', { type: () => Int }) userId: number) {
    return this.followersService.findFollowing(userId);
  }

  @Mutation(() => Boolean)
  @UseGuards(JwtAuthGuard)
  removeFollower(
    @Args('followerId', { type: () => Int }) followerId: number,
    @Args('followeeId', { type: () => Int }) followeeId: number,
  ) {
    return this.followersService.remove(followerId, followeeId);
  }
}
