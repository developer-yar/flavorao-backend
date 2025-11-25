import { ObjectType, Field, Int } from '@nestjs/graphql';
import {
  Entity,
  PrimaryColumn,
  Column,
  CreateDateColumn,
  OneToOne,
  JoinColumn,
  OneToMany,
  BeforeInsert,
} from 'typeorm';
import { User } from '@modules/users/entities/user.entity';
import { AuthRestore } from '@modules/auth-restore/entities/auth-restore.entity';
import * as bcrypt from 'bcrypt';

@Entity('user_auth')
@ObjectType()
export class UserAuth {
  @PrimaryColumn()
  @Field(() => Int)
  userId: number;

  @Column({ unique: true })
  @Field()
  email: string;

  @Column({ unique: true })
  @Field()
  username: string;

  @Column()
  passwordHash: string;

  @Column({ default: false })
  isVerified: boolean;

  @CreateDateColumn()
  @Field()
  createdAt: Date;

  @OneToOne(() => User, (user) => user.userAuth)
  @JoinColumn()
  user: User;

  @OneToMany(() => AuthRestore, (restore) => restore.userAuth)
  @Field(() => [AuthRestore], { nullable: true })
  authRestores?: AuthRestore[];

  @BeforeInsert()
  async hashPassword() {
    this.passwordHash = await bcrypt.hash(this.passwordHash, 10);
  }
}
