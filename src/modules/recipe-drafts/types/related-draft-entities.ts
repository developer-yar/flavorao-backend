import { Ingredient } from '@modules/ingredients/entities/ingredient.entity';
import { NutritionValue } from '@modules/nutrition-values/entities/nutrition-value.entity';
import { Step } from '@modules/steps/entities/step.entity';
import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class RelatedDraftEntities {
  @Field()
  imageUrl: string;

  @Field(() => [Int])
  subcategoriesId: number[];

  @Field()
  description: string;

  @Field(() => Int)
  portions: number;

  @Field(() => Int)
  time: number;

  @Field(() => Int)
  garnishTypeId: number;

  @Field(() => Int)
  meatTypeId: number;

  @Field(() => [Ingredient])
  ingredients: Ingredient[];

  @Field(() => NutritionValue)
  nutritionValue: NutritionValue;

  @Field(() => [Step])
  steps: Step[];
}
