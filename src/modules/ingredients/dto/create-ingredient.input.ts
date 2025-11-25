import { InputType, Field, Int, Float } from '@nestjs/graphql';
import { IsString, IsInt, IsNumber } from 'class-validator';

@InputType()
export class CreateIngredientInput {
  @Field(() => Int)
  @IsInt()
  measureUnitId: number;

  @Field(() => Int)
  @IsInt()
  recipeId: number;

  @Field()
  @IsString()
  title: string;

  @Field(() => Float)
  @IsNumber()
  count: number;
}
