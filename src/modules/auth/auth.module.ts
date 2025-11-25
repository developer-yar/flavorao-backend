import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthResolver } from './auth.resolver';
import { UsersModule } from '../users/users.module';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './strategies/jwt.strategy';
import { RefreshStrategy } from './strategies/refresh.strategy';
import { ConfigService } from '@nestjs/config';
import { MailModule } from '@mail/mail.module';
import { UserAuthModule } from '@modules/user-auth/user-auth.module';
import { AuthRestoreModule } from '@modules/auth-restore/auth-restore.module';

@Module({
  imports: [
    MailModule,
    UsersModule,
    UserAuthModule,
    AuthRestoreModule,
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.getOrThrow<string>('jwt.secret'),
        signOptions: {
          expiresIn: configService.getOrThrow<string>('jwt.access_token_exp_time'),
        },
      }),
    }),
  ],
  providers: [AuthService, AuthResolver, JwtStrategy, RefreshStrategy],
})
export class AuthModule {}
