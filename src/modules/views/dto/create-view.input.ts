import { InputType, Field, Int } from '@nestjs/graphql';
import { IsInt } from 'class-validator';

@InputType()
export class CreateViewInput {
  @Field(() => Int)
  @IsInt()
  recipeId: number;

  @Field(() => Int)
  @IsInt()
  userId: number;
}
