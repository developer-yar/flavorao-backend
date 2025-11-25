import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LikesResolver } from './likes.resolver';
import { LikesService } from './likes.service';
import { Like } from './entities/like.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Like])],
  providers: [LikesResolver, LikesService],
  exports: [LikesService],
})
export class LikesModule {}
