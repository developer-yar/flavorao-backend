import { PasswordsMatch } from '@common/validators/password-match.validator';
import { InputType, Field } from '@nestjs/graphql';
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Length,
  Matches,
  MinLength,
  MaxLength,
  Validate,
} from 'class-validator';

@InputType()
export class SignUpDto {
  @Field()
  @IsNotEmpty({ message: 'Surname is required' })
  @IsString({ message: 'Surname must be a string' })
  @Length(2, 50, { message: 'Surname must be between 2 and 50 characters' })
  @Matches(/^[А-ЯЁ]/, { message: 'Surname must start with an uppercase Cyrillic letter' })
  @Matches(/^[А-Яа-яЁё]+(-[А-Яа-яЁё]+)*$/, {
    message: 'Surname can only contain Cyrillic letters and "-"',
  })
  surname: string;

  @Field()
  @IsNotEmpty({ message: 'Name is required' })
  @IsString({ message: 'Name must be a string' })
  @Length(2, 50, { message: 'Name must be between 2 and 50 characters' })
  @Matches(/^[А-ЯЁ]/, { message: 'Name must start with an uppercase Cyrillic letter' })
  @Matches(/^[А-Яа-яЁё]+(-[А-Яа-яЁё]+)*$/, {
    message: 'Name can only contain Cyrillic letters and "-"',
  })
  name: string;

  @Field()
  @IsNotEmpty({ message: 'Email is required' })
  @IsString({ message: 'Email must be a string' })
  @Length(5, 254, { message: 'Email must be between 5 and 254 characters' })
  @Matches(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, {
    message: 'Please provide a valid email address',
  })
  email: string;

  @Field()
  @IsNotEmpty({ message: 'Username is required' })
  @IsString({ message: 'Username must be a string' })
  @Length(5, 30, { message: 'Username must be between 5 and 30 characters' })
  @Matches(/^[A-Za-z0-9!@#$&_+\-.]+$/, {
    message: 'Username can only contain A-Z, a-z, 0-9 and !@#$&_+-.',
  })
  username: string;

  @Field()
  @IsNotEmpty({ message: 'Password is required' })
  @IsString({ message: 'Password must be a string' })
  @MinLength(8, { message: 'Password must be at least 8 characters long' })
  @MaxLength(64, { message: 'Password must not exceed 64 characters' })
  @Matches(/^(?=.*[A-Z])(?=.*\d)[A-Za-z0-9!@#$&_+\-.]+$/, {
    message: 'Password must contain at least one uppercase letter and one number',
  })
  password: string;

  @Field()
  @IsNotEmpty({ message: 'Password confirmation is required' })
  @IsString({ message: 'Password confirmation must be a string' })
  @Validate(PasswordsMatch)
  passwordConfirmation: string;
}
