import { ObjectType, Field, Int } from '@nestjs/graphql';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { UserAuth } from '@modules/user-auth/entities/user-auth.entity';

@Entity('auth_restore')
@ObjectType()
export class AuthRestore {
  @PrimaryGeneratedColumn()
  @Field(() => Int)
  id: number;

  @ManyToOne(() => UserAuth, (userAuth) => userAuth.authRestores, {
    onDelete: 'CASCADE',
    nullable: false,
  })
  @JoinColumn()
  @Field(() => UserAuth)
  userAuth: UserAuth;

  @Column({ length: 6 })
  @Field()
  otpCode: string;

  @Column()
  @Field()
  expiresAt: Date;

  @Column({ default: false })
  @Field()
  verified: boolean;

  @CreateDateColumn()
  @Field()
  createdAt: Date;
}
