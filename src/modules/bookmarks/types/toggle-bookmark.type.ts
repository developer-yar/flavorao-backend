import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class ToggleBookmark {
  @Field(() => Boolean)
  isBookmarked: boolean;

  @Field(() => Int)
  recipeId: number;
}
