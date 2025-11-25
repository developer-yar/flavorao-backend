import { InputType, Field, Int, registerEnumType } from '@nestjs/graphql';
import { IsOptional, IsString, IsEnum, IsInt, IsArray } from 'class-validator';

export enum RecipeSortBy {
  LIKES = 'likes',
  CREATED_AT = 'createdAt',
}

registerEnumType(RecipeSortBy, {
  name: 'RecipeSortBy',
});

export enum SortOrder {
  ASC = 'ASC',
  DESC = 'DESC',
}

registerEnumType(SortOrder, {
  name: 'SortOrder',
});

@InputType()
export class GetRecipesFilterDto {
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  allergens?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  garnish?: string;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  limit?: number;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  meat?: string;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  page?: number;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  searchString?: string;

  @Field(() => RecipeSortBy, { nullable: true })
  @IsOptional()
  @IsEnum(RecipeSortBy)
  sortBy?: RecipeSortBy;

  @Field(() => SortOrder, { nullable: true })
  @IsOptional()
  @IsEnum(SortOrder)
  sortOrder?: SortOrder;

  @Field(() => [Int], { nullable: true })
  @IsOptional()
  @IsArray()
  subcategoriesIds?: number[];
}
