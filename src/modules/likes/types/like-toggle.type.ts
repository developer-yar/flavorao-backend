import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class ToggleLike {
  @Field(() => Boolean)
  isLiked: boolean;

  @Field(() => Int)
  recipeId: number;
}
