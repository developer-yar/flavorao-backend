import { InputType, Field } from '@nestjs/graphql';
import { IsNotEmpty, IsString } from 'class-validator';

@InputType()
export class AccountVerificationDto {
  @Field()
  @IsNotEmpty({ message: 'Verification token is required.' })
  @IsString({ message: 'Verification token must be a string.' })
  verificationToken: string;
}
