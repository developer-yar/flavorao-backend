import { Resolver, Mutation, Args, Int, Query } from '@nestjs/graphql';
import { LikesService } from './likes.service';
import { Like } from './entities/like.entity';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';
import { ToggleLike } from './types/like-toggle.type';
import { ToggleLikeDto } from './dto/toggle-like.dto';
import { CurrentUser } from '@common/decorators/current-user-decorator';
import { User } from '@modules/users/entities/user.entity';

@UseGuards(JwtAuthGuard)
@Resolver(() => Like)
export class LikesResolver {
  constructor(private readonly likesService: LikesService) {}

  @Mutation(() => ToggleLike)
  toggleLike(@Args('input') input: ToggleLikeDto, @CurrentUser() user: User): Promise<ToggleLike> {
    return this.likesService.toggleLike(input.recipeId, user.id);
  }

  @Query(() => [Like], { name: 'likes' })
  @UseGuards(JwtAuthGuard)
  findAll() {
    return this.likesService.findAll();
  }
}
