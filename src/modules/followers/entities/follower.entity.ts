import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Entity, PrimaryColumn, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '@modules/users/entities/user.entity';

@Entity('followers')
@ObjectType()
export class Follower {
  @PrimaryColumn({ type: 'int' })
  @Field(() => Int)
  followerId: number;

  @PrimaryColumn({ type: 'int' })
  @Field(() => Int)
  followeeId: number;

  @CreateDateColumn()
  @Field()
  createdAt: Date;

  @ManyToOne(() => User, (user) => user.following)
  @JoinColumn()
  @Field(() => User)
  follower: User;

  @ManyToOne(() => User, (user) => user.followers)
  @JoinColumn()
  @Field(() => User)
  followee: User;
}
