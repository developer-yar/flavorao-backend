import { Field, InputType, Int, registerEnumType } from '@nestjs/graphql';
import { IsEnum, IsInt, IsOptional } from 'class-validator';

export enum BLOGGERS_TYPE {
  FOLLOWED = 'FOLLOWED',
  UNFOLLOWED = 'UNFOLLOWED',
  ALL = 'ALL',
}

registerEnumType(BLOGGERS_TYPE, {
  name: 'BloggersType',
});

@InputType()
export class GetAllBloggersDto {
  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  limit?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  page?: number;

  @Field(() => BLOGGERS_TYPE, { nullable: true })
  @IsOptional()
  @IsEnum(BLOGGERS_TYPE)
  bloggersType?: BLOGGERS_TYPE;
}
