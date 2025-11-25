import { InputType, Field, Int } from '@nestjs/graphql';
import { IsInt } from 'class-validator';

@InputType()
export class ToggleBookmarkDto {
  @Field(() => Int)
  @IsInt()
  recipeId: number;
}
