import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class RecipeCounts {
  @Field(() => Int)
  likes: number;

  @Field(() => Int)
  bookmarks: number;

  @Field(() => Int)
  views: number;
}
