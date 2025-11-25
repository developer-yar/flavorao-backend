import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserAuth } from './entities/user-auth.entity';
import { UserAuthData } from './types/user-auth-data';

@Injectable()
export class UserAuthService {
  constructor(
    @InjectRepository(UserAuth)
    private readonly userAuthRepository: Repository<UserAuth>,
  ) {}

  async createUserAuth(input: UserAuthData) {
    const userAuth = this.userAuthRepository.create(input);
    await this.userAuthRepository.save(userAuth);
    return userAuth;
  }

  async setVerified(userId: number) {
    await this.userAuthRepository.update({ userId }, { isVerified: true });
  }

  async updatePassword(userId: number, passwordHash: string, username?: string) {
    await this.userAuthRepository.update(userId, { passwordHash, username });
  }

  async findByEmailOrUsername(login: string) {
    return this.userAuthRepository.findOne({
      where: [{ email: login }, { username: login }],
    });
  }

  async findByEmail(email: string) {
    return this.userAuthRepository.findOne({
      where: { email },
    });
  }

  async findByUsername(username: string) {
    return this.userAuthRepository.findOne({
      where: { username },
    });
  }
}
