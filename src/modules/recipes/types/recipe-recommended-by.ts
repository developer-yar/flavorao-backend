import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class RecipeRecommendedBy {
  @Field(() => Int)
  id: number;

  @Field()
  fullName: string;

  @Field()
  avatarUrl: string;
}
