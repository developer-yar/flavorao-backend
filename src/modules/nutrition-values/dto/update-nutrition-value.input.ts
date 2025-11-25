import { CreateNutritionValueInput } from './create-nutrition-value.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateNutritionValueInput extends PartialType(CreateNutritionValueInput) {
  @Field(() => Int)
  id: number;
}
