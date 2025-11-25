import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class CreateFollowing {
  @Field(() => Int)
  bloggerId: number;
}
