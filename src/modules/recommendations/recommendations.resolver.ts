import { Resolver, Mutation, Args, Int, Query } from '@nestjs/graphql';
import { RecommendationsService } from './recommendations.service';
import { Recommendation } from './entities/recommendation.entity';
import { CreateRecommendationInput } from './dto/create-recommendation.input';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';

@Resolver(() => Recommendation)
export class RecommendationsResolver {
  constructor(private readonly recommendationsService: RecommendationsService) {}

  @Mutation(() => Recommendation)
  @UseGuards(JwtAuthGuard)
  createRecommendation(
    @Args('createRecommendationInput')
    createRecommendationInput: CreateRecommendationInput,
  ) {
    return this.recommendationsService.create(createRecommendationInput);
  }

  @Query(() => [Recommendation], { name: 'Recommendations' })
  @UseGuards(JwtAuthGuard)
  findAll() {
    return this.recommendationsService.findAll();
  }

  @Mutation(() => Boolean)
  @UseGuards(JwtAuthGuard)
  removeRecommendation(
    @Args('userId', { type: () => Int }) userId: number,
    @Args('Id', { type: () => Int }) Id: number,
  ) {
    return this.recommendationsService.remove(userId, Id);
  }
}
