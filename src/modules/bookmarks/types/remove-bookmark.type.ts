import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class RemoveBookmark {
  @Field(() => Int)
  recipeId: number;
}
