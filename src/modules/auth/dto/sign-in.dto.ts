import { InputType, Field } from '@nestjs/graphql';
import { IsNotEmpty, IsString } from 'class-validator';

@InputType()
export class SignInDto {
  @Field()
  @IsNotEmpty({ message: 'Login is required.' })
  @IsString({ message: 'Login must be a string.' })
  login: string;

  @Field()
  @IsNotEmpty({ message: 'Password is required.' })
  @IsString({ message: 'Password must be a string.' })
  password: string;
}
