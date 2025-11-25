import { Injectable, Inject, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MoreThan, Repository } from 'typeorm';
import { AuthRestore } from './entities/auth-restore.entity';
import { UserAuth } from '@modules/user-auth/entities/user-auth.entity';
import * as otpGenerator from 'otp-generator';

@Injectable()
export class AuthRestoreService {
  constructor(
    @InjectRepository(AuthRestore)
    private readonly authRestoreRepository: Repository<AuthRestore>,
  ) {}

  async createOtp(userAuth: UserAuth): Promise<AuthRestore> {
    const otpCode = otpGenerator.generate(6, {
      digits: true,
      upperCaseAlphabets: false,
      lowerCaseAlphabets: false,
      specialChars: false,
    });

    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    await this.authRestoreRepository.delete({ userAuth });

    const authRestore = this.authRestoreRepository.create({
      userAuth,
      otpCode,
      expiresAt,
    });

    return this.authRestoreRepository.save(authRestore);
  }

  async verifyOtp(email: string, otpCode: string): Promise<boolean> {
    const authRestore = await this.authRestoreRepository.findOne({
      where: {
        otpCode,
        userAuth: { email },
        verified: false,
        expiresAt: MoreThan(new Date()),
      },
      relations: ['userAuth'],
    });

    if (!authRestore) throw new UnauthorizedException('Invalid or expired OTP');

    authRestore.verified = true;
    await this.authRestoreRepository.save(authRestore);
    return true;
  }

  async deleteOtp(userId: number) {
    await this.authRestoreRepository.delete({ userAuth: { userId } });
  }

  async findVerifiedOtp(email: string): Promise<AuthRestore> {
    const otpEntry = await this.authRestoreRepository.findOne({
      where: { userAuth: { email }, verified: true },
      relations: ['userAuth'],
    });
    return otpEntry;
  }
}
