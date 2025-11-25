import { InputType, Field, Int } from '@nestjs/graphql';
import { IsInt } from 'class-validator';

@InputType()
export class CreateSubcategoryRecipeInput {
  @Field(() => Int)
  @IsInt()
  subcategoryId: number;

  @Field(() => Int)
  @IsInt()
  recipeId: number;
}
