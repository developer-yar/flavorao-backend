import { InputType, Field, Int } from '@nestjs/graphql';
import { IsString, IsInt, IsBoolean, IsNumber } from 'class-validator';

@InputType()
export class CreateRecipeInput {
  @Field(() => Int, { nullable: true })
  @IsInt()
  userId: number;

  @Field(() => Int, { nullable: true })
  @IsInt()
  meatTypeId: number;

  @Field(() => Int, { nullable: true })
  @IsInt()
  garnishTypeId: number;

  @Field()
  @IsString()
  title: string;

  @Field()
  @IsString()
  slug: string;

  @Field({ nullable: true })
  @IsString()
  description: string;

  @Field({ nullable: true })
  @IsString()
  imageUrl: string;

  @Field({ nullable: true })
  @IsInt()
  portions: number;

  @Field({ nullable: true })
  @IsInt()
  timeMinutes: number;
}
