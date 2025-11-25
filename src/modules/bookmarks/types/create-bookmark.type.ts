import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class CreateBookmark {
  @Field(() => Int)
  recipeId: number;
}
