import { Field, InputType, Int } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Max,
  MaxLength,
  Min,
  ValidateNested,
  ArrayMinSize,
} from 'class-validator';

@InputType()
class IngredientDto {
  @Field()
  @IsOptional()
  @IsString()
  @MaxLength(50)
  title: string;

  @Field(() => Int)
  @IsOptional()
  @IsInt()
  @IsPositive()
  count: number;

  @Field(() => Int)
  @IsOptional()
  @IsInt()
  @IsPositive()
  measureUnitId: number;
}

@InputType()
class NutritionValueDto {
  @Field(() => Int)
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  proteins: number;

  @Field(() => Int)
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  fats: number;

  @Field(() => Int)
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  carbohydrates: number;
}

@InputType()
class StepDto {
  @Field()
  @IsNumber()
  @IsOptional()
  @IsString()
  imageUrl: string;

  @Field()
  @IsOptional()
  @IsString()
  @MaxLength(300)
  description: string;
}

@InputType()
export class CreateRecipeDraftDto {
  @Field()
  @IsNotEmpty()
  @IsString()
  @MaxLength(50)
  title: string;

  @Field()
  @IsOptional()
  @IsString()
  imageUrl: string;

  @Field(() => [Int])
  @IsOptional()
  @IsArray()
  @ArrayMinSize(3)
  @IsInt({ each: true })
  subcategoriesId: number[];

  @Field()
  @IsOptional()
  @IsString()
  @MaxLength(500)
  description: string;

  @Field(() => Int)
  @IsOptional()
  @IsInt()
  @IsPositive()
  portions: number;

  @Field(() => Int)
  @IsOptional()
  @IsInt()
  @IsPositive()
  time: number;

  @Field(() => Int)
  @IsOptional()
  @IsInt()
  @IsPositive()
  garnishTypeId: number;

  @Field(() => Int)
  @IsOptional()
  @IsInt()
  @IsPositive()
  meatTypeId: number;

  @Field(() => NutritionValueDto)
  @IsOptional()
  @ValidateNested()
  @Type(() => NutritionValueDto)
  nutritionValue: NutritionValueDto;

  @Field(() => [IngredientDto])
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => IngredientDto)
  ingredients: IngredientDto[];

  @Field(() => [StepDto])
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => StepDto)
  steps: StepDto[];
}
