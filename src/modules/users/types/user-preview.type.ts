import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class UserPreview {
  @Field(() => Int)
  id: number;

  @Field()
  fullName: string;

  @Field()
  username: string;

  @Field({ nullable: true })
  avatarUrl: string;
}
