import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class ToggleFollowing {
  @Field(() => Boolean)
  isFollowing: boolean;

  @Field(() => Int)
  bloggerId: number;
}
