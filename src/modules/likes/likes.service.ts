import { Injectable, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Like } from './entities/like.entity';
import { ToggleLike } from './types/like-toggle.type';

@Injectable()
export class LikesService {
  constructor(
    @InjectRepository(Like)
    private readonly likesRepository: Repository<Like>,
  ) {}

  async toggleLike(recipeId: number, userId: number): Promise<ToggleLike> {
    const like = { recipeId, userId };
    const existingLike = await this.likesRepository.findOne({ where: like });
    if (!existingLike) {
      await this.likesRepository.save(like);
      return { isLiked: true, recipeId };
    } else {
      await this.likesRepository.delete(like);
      return { isLiked: false, recipeId };
    }
  }

  async findAll(): Promise<Like[]> {
    return this.likesRepository.find({ relations: ['recipe', 'user'] });
  }

  async getLikesCountByUserId(userId: number): Promise<number> {
    return this.likesRepository.countBy({ userId });
  }
}
