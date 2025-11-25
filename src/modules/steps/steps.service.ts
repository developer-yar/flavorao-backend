import { Injectable, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cache } from 'cache-manager';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Step } from './entities/step.entity';
import { CreateStepInput } from './dto/create-step.input';
import { UpdateStepInput } from './dto/update-step.input';

@Injectable()
export class StepsService {
  constructor(
    @InjectRepository(Step)
    private readonly repository: Repository<Step>,
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
  ) {}

  async create(input: CreateStepInput) {
    const entity = this.repository.create(input);
    return this.repository.save(entity);
  }

  async findAll(): Promise<Step[]> {
    const cacheKey = 'steps_all';
    let entities = await this.cacheManager.get<Step[]>(cacheKey);
    if (!entities) {
      entities = await this.repository.find({ relations: ['recipe'] });
      await this.cacheManager.set(cacheKey, entities, 300);
    }
    return entities;
  }

  async findById(id: number): Promise<Step> {
    const cacheKey = `step_${id}`;
    let entity = await this.cacheManager.get<Step>(cacheKey);
    if (!entity) {
      entity = await this.repository.findOne({ where: { id }, relations: ['recipe'] });
      await this.cacheManager.set(cacheKey, entity, 300);
    }
    return entity;
  }

  async update(id: number, input: UpdateStepInput) {
    await this.repository.update(id, input);
    this.cacheManager.del(`step_${id}`);
    return this.findById(id);
  }

  async remove(id: number) {
    const entity = await this.findById(id);
    await this.repository.delete(id);
    this.cacheManager.del(`step_${id}`);
    return entity;
  }
}
