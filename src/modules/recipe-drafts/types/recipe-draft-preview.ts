import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class RecipeDraftPreview {
  @Field(() => Int)
  id: number;

  @Field()
  title: string;

  @Field()
  description: string;

  @Field()
  imageUrl: string;
}
