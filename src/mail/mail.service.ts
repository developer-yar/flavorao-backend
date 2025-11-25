import { Injectable, Logger } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);

  constructor(
    private readonly mailerService: MailerService,
    private readonly configService: ConfigService,
  ) {}

  async sendVerificationEmail(email: string, token: string, name: string) {
    const frontendUrl = this.configService.get<string>('frontend_url');
    const verificationLink = `${frontendUrl}/verify?token=${token}`;

    try {
      await this.mailerService.sendMail({
        to: email,
        subject: 'Flavorao – Подтверждение регистрации',
        html: `
          <h2>Подтверждение регистрации</h2>
          <p>Здравствуйте, ${name}!</p>
          <p>Пожалуйста, подтвердите ваш адрес электронной почты, перейдя по ссылке ниже:</p>
          <a href="${verificationLink}" target="_blank">${verificationLink}</a>
          <p>Если вы не регистрировались, просто игнорируйте это письмо.</p>
        `,
        text: `Подтвердите регистрацию, перейдя по ссылке: ${verificationLink}`,
      });
      this.logger.log(`Verification email sent to ${email}`);
    } catch (error) {
      this.logger.error(`Failed to send verification email to ${email}: ${error.message}`);
      throw error;
    }
  }

  async sendPasswordResetEmail(email: string, otpCode: string, expTime: number = 2) {
    const expirationTimeStr = (expTime: number) => {
      const unit = expTime === 1 ? 'минуту' : expTime < 5 ? 'минуты' : 'минут';
      return `${expTime} ${unit}`;
    };

    try {
      await this.mailerService.sendMail({
        to: email,
        subject: 'Flavorao – Сброс пароля',
        html: `
        <h2>Сброс пароля</h2>
        <p>Здравствуйте!</p>
        <p>Для сброса пароля введите следующий одноразовый код: <strong>${otpCode}</strong></p>
        <p>Код действителен в течение ${expirationTimeStr(expTime)}.</p>
      `,
        text: `Ваш одноразовый код для сброса пароля: ${otpCode} (действителен ${expirationTimeStr(expTime)})`,
      });
      this.logger.log(`Password reset OTP sent to ${email}`);
    } catch (error) {
      this.logger.error(`Failed to send password reset OTP to ${email}: ${error.message}`);
      throw error;
    }
  }
}
