import { Resolver, Query, Mutation, Args, Int, ResolveField, Parent, Float } from '@nestjs/graphql';
import { NutritionValuesService } from './nutrition-values.service';
import { NutritionValue } from './entities/nutrition-value.entity';
import { CreateNutritionValueInput } from './dto/create-nutrition-value.input';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';

@Resolver(() => NutritionValue)
export class NutritionValuesResolver {
  constructor(private readonly nutritionValuesService: NutritionValuesService) {}

  @Mutation(() => NutritionValue)
  @UseGuards(JwtAuthGuard)
  createNutritionValue(
    @Args('createNutritionValueInput') createNutritionValueInput: CreateNutritionValueInput,
  ) {
    return this.nutritionValuesService.create(createNutritionValueInput);
  }

  @Query(() => [NutritionValue], { name: 'nutritionValues' })
  @UseGuards(JwtAuthGuard)
  findAll() {
    return this.nutritionValuesService.findAll();
  }

  @ResolveField(() => Float)
  async calories(@Parent() nutritionValue: NutritionValue): Promise<number> {
    return this.nutritionValuesService.getCalories(nutritionValue);
  }
}
