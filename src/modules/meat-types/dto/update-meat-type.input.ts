import { CreateMeatTypeInput } from './create-meat-type.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateMeatTypeInput extends PartialType(CreateMeatTypeInput) {
  @Field(() => Int)
  id: number;
}
