import { MetaData } from '@common/classes/meta';
import { ObjectType, Field, Int } from '@nestjs/graphql';

export const createPageType = <TItem>(ItemClass: new () => TItem) => {
  @ObjectType({ isAbstract: true })
  abstract class PageType {
    @Field(() => [ItemClass])
    items: TItem[];

    @Field(() => MetaData)
    meta: MetaData;
  }

  return PageType;
};
