import { InputType, Field, Int } from '@nestjs/graphql';
import { IsInt } from 'class-validator';

@InputType()
export class ToggleFollowingDto {
  @Field(() => Int)
  @IsInt()
  bloggerId: number;
}
