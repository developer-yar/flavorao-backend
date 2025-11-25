import { UserAuth } from '../entities/user-auth.entity';

export type UserAuthData = Omit<UserAuth, 'createdAt' | 'isVerified' | 'user' | 'authRestores'>;
