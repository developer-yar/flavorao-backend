import { Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class UploadedAvatar {
  @Field()
  key: string;

  @Field()
  url: string;
}
