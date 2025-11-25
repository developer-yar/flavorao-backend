import { Field, InputType, Int, PartialType } from '@nestjs/graphql';
import { CreateRecipeDraftDto } from './create-recipe-draft.dto';
import { IsInt, IsPositive } from 'class-validator';

@InputType()
export class UpdateRecipeDraftDto extends PartialType(CreateRecipeDraftDto) {
  @Field(() => Int)
  @IsInt()
  @IsPositive()
  recipeDraftId: number;
}
