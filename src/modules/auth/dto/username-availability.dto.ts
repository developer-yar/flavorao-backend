import { InputType, Field } from '@nestjs/graphql';
import { IsNotEmpty, IsString, Length, Matches } from 'class-validator';

@InputType()
export class UsernameAvailabilityDto {
  @Field()
  @IsNotEmpty({ message: 'Username is required' })
  @IsString({ message: 'Username must be a string' })
  @Length(5, 30, { message: 'Username must be between 5 and 30 characters' })
  @Matches(/^[A-Za-z0-9!@#$&_+\-.]+$/, {
    message: 'Username can only contain A-Z, a-z, 0-9 and !@#$&_+-.',
  })
  username: string;
}
