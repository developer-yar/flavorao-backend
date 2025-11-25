import { Field, ObjectType } from '@nestjs/graphql';
import { Blogger } from './blogger.type';
import { MetaData } from '@common/classes/meta';

@ObjectType()
export class BloggerPage {
  @Field(() => [Blogger])
  items: Blogger[];

  @Field(() => MetaData, { nullable: true })
  meta?: MetaData;
}
