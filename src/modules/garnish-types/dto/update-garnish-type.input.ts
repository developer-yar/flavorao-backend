import { CreateGarnishTypeInput } from './create-garnish-type.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateGarnishTypeInput extends PartialType(CreateGarnishTypeInput) {
  @Field(() => Int)
  id: number;
}
