import { InputType, Field, Int } from '@nestjs/graphql';
import { IsString, IsInt } from 'class-validator';

@InputType()
export class CreateStepInput {
  @Field(() => Int)
  @IsInt()
  recipeId: number;

  @Field(() => Int)
  @IsInt()
  stepNumber: number;

  @Field()
  @IsString()
  description: string;

  @Field({ nullable: true })
  @IsString()
  imageUrl: string;
}
