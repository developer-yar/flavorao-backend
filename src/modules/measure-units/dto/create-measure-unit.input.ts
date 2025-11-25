import { InputType, Field } from '@nestjs/graphql';
import { IsString } from 'class-validator';

@InputType()
export class CreateMeasureUnitInput {
  @Field()
  @IsString()
  title: string;
}
