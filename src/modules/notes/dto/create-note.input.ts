import { InputType, Field, Int } from '@nestjs/graphql';
import { IsString, IsInt } from 'class-validator';

@InputType()
export class CreateNoteInput {
  @Field(() => Int)
  @IsInt()
  userId: number;

  @Field({ nullable: true })
  @IsString()
  title: string;

  @Field()
  @IsString()
  text: string;
}
