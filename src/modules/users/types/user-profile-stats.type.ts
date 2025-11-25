import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class UserProfileStats {
  @Field(() => Int)
  recipeDraftsCount: number;

  @Field(() => Int)
  recipesCount: number;

  @Field(() => Int)
  notesCount: number;

  @Field(() => Int)
  followersCount: number;

  @Field(() => Int)
  bookmarksCount: number;

  @Field(() => Int)
  likesCount: number;
}
