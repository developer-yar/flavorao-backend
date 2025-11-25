import { Resolver, Mutation, Args, Int, Query } from '@nestjs/graphql';
import { ViewsService } from './views.service';
import { View } from './entities/view.entity';
import { CreateViewInput } from './dto/create-view.input';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';

@Resolver(() => View)
export class ViewsResolver {
  constructor(private readonly viewsService: ViewsService) {}

  @Mutation(() => View)
  @UseGuards(JwtAuthGuard)
  createView(@Args('createViewInput') createViewInput: CreateViewInput) {
    return this.viewsService.create(createViewInput);
  }

  @Query(() => [View], { name: 'views' })
  @UseGuards(JwtAuthGuard)
  findAll() {
    return this.viewsService.findAll();
  }

  @Mutation(() => Boolean)
  @UseGuards(JwtAuthGuard)
  removeView(
    @Args('recipeId', { type: () => Int }) recipeId: number,
    @Args('userId', { type: () => Int }) userId: number,
  ) {
    return this.viewsService.remove(recipeId, userId);
  }
}
