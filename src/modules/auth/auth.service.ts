import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { SignInDto } from './dto/sign-in.dto';
import { SignUpDto } from './dto/sign-up.dto';
import * as bcrypt from 'bcrypt';
import { ConfigService } from '@nestjs/config';
import { OtpVerificationDto } from './dto/otp-verification.dto';
import { EmailVerificationDto } from './dto/email-verification.dto';
import { ResetCredentialsDto } from './dto/reset-credentials.dto';
import { MailService } from '@mail/mail.service';
import { AccountVerificationDto } from './dto/account-verification.dto';
import { Response } from 'express';
import { GqlContext } from '@common/interfaces/gql-context.interface';
import { UserAuthService } from '@modules/user-auth/user-auth.service';
import { AuthRestoreService } from '@modules/auth-restore/auth-restore.service';

@Injectable()
export class AuthService {
  private readonly access_token_exp_time: string;
  private readonly refresh_token_exp_time: string;
  private readonly verification_token_exp_time: string;

  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly mailService: MailService,
    private readonly configService: ConfigService,
    private readonly userAuthService: UserAuthService,
    private readonly authRestoreService: AuthRestoreService,
  ) {
    this.access_token_exp_time = configService.getOrThrow<string>('jwt.access_token_exp_time');
    this.refresh_token_exp_time = configService.getOrThrow<string>('jwt.refresh_token_exp_time');
    this.verification_token_exp_time = configService.getOrThrow<string>(
      'jwt.verification_token_exp_time',
    );
  }

  generateTokenPair(userId: number) {
    const accessToken = this.jwtService.sign(
      { sub: userId, type: TOKEN_TYPE.ACCESS },
      { expiresIn: this.access_token_exp_time },
    );
    const refreshToken = this.jwtService.sign(
      { sub: userId, type: TOKEN_TYPE.REFRESH },
      { expiresIn: this.refresh_token_exp_time },
    );

    return { accessToken, refreshToken };
  }

  setTokens(res: Response, accessToken: string, refreshToken: string) {
    res.cookie(TOKEN_TYPE.ACCESS, accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 15 * 60 * 1000,
    });

    res.cookie(TOKEN_TYPE.REFRESH, refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
  }

  clearTokens(context: GqlContext) {
    context.res.clearCookie(TOKEN_TYPE.ACCESS);
    context.res.clearCookie(TOKEN_TYPE.REFRESH);
  }

  async refresh(context: GqlContext) {
    try {
      const { req, res } = context;
      const refreshToken = req.cookies.refresh;

      if (!refreshToken)
        throw new UnauthorizedException({
          message: 'Refresh token missing',
          meta: { errorKey: 'REFRESH_TOKEN_MISSING' },
        });

      const payload = this.jwtService.verify(refreshToken);

      if (payload.type !== TOKEN_TYPE.REFRESH)
        throw new UnauthorizedException({
          message: 'Invalid token type',
          meta: { errorKey: 'REFRESH_TOKEN_INVALID' },
        });

      const user = await this.usersService.findById(payload.sub);
      if (!user)
        throw new UnauthorizedException({
          message: 'User not found',
          meta: { errorKey: 'REFRESH_USER_NOT_FOUND' },
        });

      const { accessToken, refreshToken: newRefreshToken } = this.generateTokenPair(user.id);
      this.setTokens(res, accessToken, newRefreshToken);

      return true;
    } catch (err) {
      throw new UnauthorizedException({
        message: 'Refresh token invalid or expired',
        meta: { errorKey: 'TOKEN_EXPIRED' },
      });
    }
  }

  async signIn(input: SignInDto, context: GqlContext) {
    const user = await this.usersService.findByEmailOrUsername(input.login);

    if (!user || !(await bcrypt.compare(input.password, user.userAuth.passwordHash))) {
      throw new UnauthorizedException({
        message: 'Incorrect login or password',
        meta: { errorKey: 'INVALID_CREDENTIALS', field: 'loginOrPassword' },
      });
    } else if (!user.userAuth.isVerified)
      throw new ForbiddenException({
        message: 'Account is not verified',
        meta: { errorKey: 'VERIFICATION_FAIL', field: 'isVerified', details: user.userAuth.email },
      });

    const { res } = context;

    const { accessToken, refreshToken } = this.generateTokenPair(user.id);
    this.setTokens(res, accessToken, refreshToken);

    return { user };
  }

  async checkEmailAvailability(email: string) {
    const user = await this.userAuthService.findByEmail(email);
    return !user;
  }

  async checkUsernameAvailability(username: string) {
    const user = await this.userAuthService.findByUsername(username);
    return !user;
  }

  async signUp(input: SignUpDto) {
    const { surname, name, email, username, password, passwordConfirmation } = input;

    const existingEmail = await this.userAuthService.findByEmail(email);

    if (existingEmail)
      throw new ConflictException({
        message: 'Email is already registered',
        meta: {
          errorKey: 'EMAIL_CONFLICT',
          field: 'email',
        },
      });

    const existingUsername = await this.userAuthService.findByUsername(username);

    if (existingUsername)
      throw new ConflictException({
        message: 'Username is already taken',
        meta: {
          errorKey: 'USERNAME_CONFLICT',
          field: 'username',
        },
      });

    if (password !== passwordConfirmation)
      throw new BadRequestException({
        message: 'Passwords are not equal',
        meta: {
          errorKey: 'NOT_EQUAL_PASSWORDS',
          field: 'passwordConfirmation',
        },
      });

    const user = await this.usersService.create({
      surname,
      name,
      email,
      username,
      passwordHash: password,
    });

    const verificationToken = this.jwtService.sign(
      { sub: user.id, type: TOKEN_TYPE.VERIFICATION },
      { expiresIn: this.verification_token_exp_time },
    );

    try {
      await this.mailService.sendVerificationEmail(email, verificationToken, name);
    } catch (err) {
      console.error('Failed to send verification email', err);
    }

    return { user };
  }

  async verifyAccount(input: AccountVerificationDto): Promise<boolean> {
    try {
      const payload = this.jwtService.verify(input.verificationToken, { ignoreExpiration: false });

      if (payload.type !== TOKEN_TYPE.VERIFICATION) {
        throw new BadRequestException('Invalid token type');
      }

      const user = await this.usersService.findById(payload.sub);
      if (!user) throw new NotFoundException('User not found');

      if (user.userAuth.isVerified) return true;

      await this.userAuthService.setVerified(user.id);

      return true;
    } catch (err) {
      throw new BadRequestException('Invalid or expired verification token');
    }
  }

  async requestPasswordReset(emailVerificationDto: EmailVerificationDto): Promise<boolean> {
    const { email } = emailVerificationDto;
    const userAuth = await this.userAuthService.findByEmail(email);
    if (!userAuth) throw new NotFoundException('User not found');

    const authRestore = await this.authRestoreService.createOtp(userAuth);

    const expMinutes = Math.round((authRestore.expiresAt.getTime() - Date.now()) / 60000);
    try {
      await this.mailService.sendPasswordResetEmail(email, authRestore.otpCode, expMinutes);
    } catch (err) {
      console.error('Failed to send password reset email', err);
    }

    return true;
  }

  async verifyOtpCode(otpVerificationDto: OtpVerificationDto) {
    const { email, otpCode } = otpVerificationDto;
    return this.authRestoreService.verifyOtp(email, otpCode);
  }

  async resetCredentials(resetCredentialsDto: ResetCredentialsDto) {
    const { email, username, password } = resetCredentialsDto;

    const otpEntry = await this.authRestoreService.findVerifiedOtp(email);
    if (!otpEntry) {
      throw new BadRequestException({
        message: 'OTP is not verified',
        meta: {
          errorKey: 'OTP_VERIFICATION_ERROR',
          field: 'otpCode',
        },
      });
    }

    const { userId } = otpEntry.userAuth;

    await this.userAuthService.updatePassword(userId, password, username);
    await this.authRestoreService.deleteOtp(userId);

    return true;
  }
}
