import { Injectable, Inject, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cache } from 'cache-manager';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Follower } from './entities/follower.entity';
import { ToggleFollowingDto } from './dto/toggle-following.dto';
import { ToggleFollowing } from './types/toggle-following.type';
import { FollowerPrimaryKey } from './types/follower-primary-key';
import { CACHE_KEYS } from '@common/consts/cache-keys';
import { CreateFollowing } from './types/create-following.type';
import { RemoveFollowing } from './types/remove-following.type';

@Injectable()
export class FollowersService {
  constructor(
    @InjectRepository(Follower)
    private readonly followersRepository: Repository<Follower>,
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
  ) {}

  async toggleFollowing(following: FollowerPrimaryKey): Promise<ToggleFollowing> {
    const existingBookmark = await this.followersRepository.findOne({ where: following });

    if (!existingBookmark) {
      const { bloggerId } = await this.createFollowing(following);
      return { isFollowing: true, bloggerId };
    } else {
      const { bloggerId } = await this.removeFollowing(following);
      return { isFollowing: false, bloggerId };
    }
  }

  async createFollowing(follower: FollowerPrimaryKey): Promise<CreateFollowing> {
    await this.followersRepository.save(follower);

    // await this.cacheManager.del(`${CACHE_KEYS.USER_PROFILE}${follower.userId}`);

    const { followerId: bloggerId } = follower;
    return { bloggerId };
  }

  async removeFollowing(follower: FollowerPrimaryKey): Promise<RemoveFollowing> {
    await this.followersRepository.delete(follower);

    // await this.cacheManager.del(`${CACHE_KEYS.USER_PROFILE}${follower.userId}`);

    const { followerId: bloggerId } = follower;
    return { bloggerId };
  }

  async findAll(): Promise<Follower[]> {
    return this.followersRepository.find({ relations: ['follower', 'followee'] });
  }

  async findFollowers(followeeId: number): Promise<Follower[]> {
    return this.followersRepository.find({
      where: { followeeId },
      relations: ['follower', 'followee'],
    });
  }

  async findFollowing(followerId: number): Promise<Follower[]> {
    return this.followersRepository.find({
      where: { followerId },
      relations: ['follower', 'followee'],
    });
  }

  async remove(followerId: number, followeeId: number) {
    await this.followersRepository.delete({ followerId, followeeId });
    return true;
  }

  async getFollowersCountByUserId(userId: number): Promise<number> {
    return this.followersRepository.countBy({ followeeId: userId });
  }
}
