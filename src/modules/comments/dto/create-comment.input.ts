import { InputType, Field, Int } from '@nestjs/graphql';
import { IsString, IsInt } from 'class-validator';

@InputType()
export class CreateCommentInput {
  @Field(() => Int, { nullable: true })
  @IsInt()
  parentCommentId: number;

  @Field(() => Int)
  @IsInt()
  recipeId: number;

  @Field(() => Int)
  @IsInt()
  userId: number;

  @Field()
  @IsString()
  text: string;
}
