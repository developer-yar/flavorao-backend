import { Injectable, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { View } from './entities/view.entity';
import { CreateViewInput } from './dto/create-view.input';

@Injectable()
export class ViewsService {
  constructor(
    @InjectRepository(View)
    private readonly repository: Repository<View>,
  ) {}

  async create(input: CreateViewInput) {
    const entity = this.repository.create(input);
    return this.repository.save(entity);
  }

  async findAll(): Promise<View[]> {
    return this.repository.find({ relations: ['recipe', 'user'] });
  }

  async remove(recipeId: number, userId: number) {
    await this.repository.delete({ recipeId, userId });
    return true;
  }
}
