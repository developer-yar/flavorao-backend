import { Note } from '@modules/notes/entities/note.entity';
import { Recipe } from '@modules/recipes/entities/recipe.entity';
import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Blogger {
  @Field(() => Int)
  id: number;

  @Field()
  fullName: string;

  @Field()
  username: string;

  @Field({ nullable: true })
  avatarUrl: string;

  @Field(() => Boolean)
  isUserFollowing: boolean;

  @Field({ nullable: true })
  latestNote?: string;

  @Field(() => [Note])
  notes: Note[];

  @Field(() => [Recipe], { nullable: true })
  recipes?: Recipe[];

  @Field(() => Int)
  followersCount: number;

  @Field(() => Int)
  bookmarksCount: number;

  @Field(() => Int, { nullable: true })
  newRecipesCount?: number;
}
