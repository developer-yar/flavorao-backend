import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class MetaData {
  @Field(() => Int)
  totalCount: number;

  @Field(() => Int)
  page: number;

  @Field(() => Int)
  limit: number;

  @Field()
  hasPrevPage: boolean;

  @Field()
  hasNextPage: boolean;
}
