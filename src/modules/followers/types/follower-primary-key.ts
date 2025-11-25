import { Follower } from '../entities/follower.entity';

export type FollowerPrimaryKey = Pick<Follower, 'followerId' | 'followeeId'>;
