import { Resolver, Mutation, Args, Context, Query } from '@nestjs/graphql';
import { AuthService } from './auth.service';
import { SignInDto } from './dto/sign-in.dto';
import { SignUpDto } from './dto/sign-up.dto';
import { AuthType } from '../users/types/auth.type';
import { OtpVerificationDto } from './dto/otp-verification.dto';
import { EmailVerificationDto } from './dto/email-verification.dto';
import { ResetCredentialsDto } from './dto/reset-credentials.dto';
import { AccountVerificationDto } from './dto/account-verification.dto';
import { GqlContext } from '@common/interfaces/gql-context.interface';
import { User } from '@modules/users/entities/user.entity';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';
import { CurrentUser } from '@common/decorators/current-user-decorator';
import { RefreshGuard } from '@common/guards/refresh.guard';
import { EmailAvailabilityDto } from './dto/email-availability.dto';
import { UsernameAvailabilityDto } from './dto/username-availability.dto';

@Resolver('Auth')
export class AuthResolver {
  constructor(private authService: AuthService) {}

  @Mutation(() => AuthType)
  async signIn(@Args('input') input: SignInDto, @Context() context: GqlContext): Promise<AuthType> {
    return this.authService.signIn(input, context);
  }

  @Mutation(() => AuthType)
  async signUp(@Args('input') input: SignUpDto): Promise<AuthType> {
    return this.authService.signUp(input);
  }

  @Query(() => User)
  @UseGuards(JwtAuthGuard)
  me(@CurrentUser() user: User) {
    return user;
  }

  @Mutation(() => Boolean)
  async logout(@Context() context: GqlContext): Promise<Boolean> {
    this.authService.clearTokens(context);
    return true;
  }

  @Mutation(() => Boolean)
  async checkEmailAvailability(@Args('input') input: EmailAvailabilityDto): Promise<Boolean> {
    return this.authService.checkEmailAvailability(input.email);
  }

  @Mutation(() => Boolean)
  async checkUsernameAvailability(@Args('input') input: UsernameAvailabilityDto): Promise<Boolean> {
    return this.authService.checkUsernameAvailability(input.username);
  }

  @Mutation(() => Boolean)
  async verifyAccount(@Args('input') input: AccountVerificationDto): Promise<boolean> {
    return this.authService.verifyAccount(input);
  }

  @Mutation(() => Boolean)
  @UseGuards(RefreshGuard)
  async refresh(@Context() context: GqlContext): Promise<boolean> {
    return this.authService.refresh(context);
  }

  @Mutation(() => Boolean)
  async requestPasswordReset(@Args('input') input: EmailVerificationDto): Promise<boolean> {
    return this.authService.requestPasswordReset(input);
  }

  @Mutation(() => Boolean)
  async verifyOtpCode(@Args('input') input: OtpVerificationDto): Promise<boolean> {
    return this.authService.verifyOtpCode(input);
  }

  @Mutation(() => Boolean)
  async resetCredentials(@Args('input') input: ResetCredentialsDto): Promise<boolean> {
    return this.authService.resetCredentials(input);
  }
}
