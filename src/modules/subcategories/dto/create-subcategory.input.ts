import { InputType, Field, Int } from '@nestjs/graphql';
import { IsString, IsInt } from 'class-validator';

@InputType()
export class CreateSubcategoryInput {
  @Field(() => Int)
  @IsInt()
  categoryId: number;

  @Field()
  @IsString()
  title: string;

  @Field()
  @IsString()
  slug: string;
}
