import { CreateMeasureUnitInput } from './create-measure-unit.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateMeasureUnitInput extends PartialType(CreateMeasureUnitInput) {
  @Field(() => Int)
  id: number;
}
