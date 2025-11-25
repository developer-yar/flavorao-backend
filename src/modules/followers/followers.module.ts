import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FollowersResolver } from './followers.resolver';
import { FollowersService } from './followers.service';
import { Follower } from './entities/follower.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Follower])],
  providers: [FollowersResolver, FollowersService],
  exports: [FollowersService],
})
export class FollowersModule {}
