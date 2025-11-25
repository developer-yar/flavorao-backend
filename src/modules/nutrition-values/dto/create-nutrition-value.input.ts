import { InputType, Field, Int, Float } from '@nestjs/graphql';
import { IsInt, IsNumber } from 'class-validator';

@InputType()
export class CreateNutritionValueInput {
  @Field(() => Int)
  @IsInt()
  recipeId: number;

  @Field(() => Float)
  @IsNumber()
  proteins: number;

  @Field(() => Float)
  @IsNumber()
  fats: number;

  @Field(() => Float)
  @IsNumber()
  carbohydrates: number;
}
