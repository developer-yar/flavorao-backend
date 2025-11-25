import { ObjectType, Field, Int } from '@nestjs/graphql';
import { UserProfileStats } from './user-profile-stats.type';

@ObjectType()
export class UserProfile {
  @Field(() => Int)
  id: number;

  @Field()
  fullName: string;

  @Field()
  username: string;

  @Field({ nullable: true })
  avatarUrl: string;

  @Field()
  surname: string;

  @Field()
  name: string;

  @Field()
  email: string;

  @Field(() => UserProfileStats)
  stats: UserProfileStats;
}
