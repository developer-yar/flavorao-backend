import { Injectable, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Recommendation } from './entities/recommendation.entity';
import { CreateRecommendationInput } from './dto/create-recommendation.input';

@Injectable()
export class RecommendationsService {
  constructor(
    @InjectRepository(Recommendation)
    private readonly repository: Repository<Recommendation>,
  ) {}

  async create(input: CreateRecommendationInput) {
    const entity = this.repository.create(input);
    return this.repository.save(entity);
  }

  async findAll(): Promise<Recommendation[]> {
    return this.repository.find({ relations: ['user', 'recipe'] });
  }

  async remove(userId: number, recipeId: number) {
    await this.repository.delete({ userId, recipeId });
    return true;
  }
}
