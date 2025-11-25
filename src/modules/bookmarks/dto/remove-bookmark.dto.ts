import { InputType, Field, Int } from '@nestjs/graphql';
import { IsInt } from 'class-validator';

@InputType()
export class RemoveBookmarkDto {
  @Field(() => Int)
  @IsInt()
  recipeId: number;
}
