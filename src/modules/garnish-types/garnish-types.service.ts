import { Injectable, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cache } from 'cache-manager';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { GarnishType } from './entities/garnish-type.entity';
import { CreateGarnishTypeInput } from './dto/create-garnish-type.input';
import { UpdateGarnishTypeInput } from './dto/update-garnish-type.input';

@Injectable()
export class GarnishTypesService {
  constructor(
    @InjectRepository(GarnishType)
    private readonly repository: Repository<GarnishType>,
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
  ) {}

  async create(input: CreateGarnishTypeInput) {
    const entity = this.repository.create(input);
    return this.repository.save(entity);
  }

  async findAll(): Promise<GarnishType[]> {
    const cacheKey = 'garnish_types_all';
    let entities = await this.cacheManager.get<GarnishType[]>(cacheKey);
    if (!entities) {
      entities = await this.repository.find();
      await this.cacheManager.set(cacheKey, entities, 300);
    }
    return entities;
  }

  async findById(id: number): Promise<GarnishType> {
    const cacheKey = `garnish_type_${id}`;
    let entity = await this.cacheManager.get<GarnishType>(cacheKey);
    if (!entity) {
      entity = await this.repository.findOne({ where: { id } });
      await this.cacheManager.set(cacheKey, entity, 300);
    }
    return entity;
  }

  async update(id: number, input: UpdateGarnishTypeInput) {
    await this.repository.update(id, input);
    this.cacheManager.del(`garnish_type_${id}`);
    return this.findById(id);
  }

  async remove(id: number) {
    const entity = await this.findById(id);
    await this.repository.delete(id);
    this.cacheManager.del(`garnish_type_${id}`);
    return entity;
  }
}
