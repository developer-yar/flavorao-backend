import { Injectable, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cache } from 'cache-manager';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { MeatType } from './entities/meat-type.entity';
import { CreateMeatTypeInput } from './dto/create-meat-type.input';
import { UpdateMeatTypeInput } from './dto/update-meat-type.input';

@Injectable()
export class MeatTypesService {
  constructor(
    @InjectRepository(MeatType)
    private readonly repository: Repository<MeatType>,
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
  ) {}

  async create(input: CreateMeatTypeInput) {
    const entity = this.repository.create(input);
    return this.repository.save(entity);
  }

  async findAll(): Promise<MeatType[]> {
    const cacheKey = 'meat_types_all';
    let entities = await this.cacheManager.get<MeatType[]>(cacheKey);
    if (!entities) {
      entities = await this.repository.find();
      await this.cacheManager.set(cacheKey, entities, 300);
    }
    return entities;
  }

  async findById(id: number): Promise<MeatType> {
    const cacheKey = `meat_type_${id}`;
    let entity = await this.cacheManager.get<MeatType>(cacheKey);
    if (!entity) {
      entity = await this.repository.findOne({ where: { id } });
      await this.cacheManager.set(cacheKey, entity, 300);
    }
    return entity;
  }

  async update(id: number, input: UpdateMeatTypeInput) {
    await this.repository.update(id, input);
    this.cacheManager.del(`meat_type_${id}`);
    return this.findById(id);
  }

  async remove(id: number) {
    const entity = await this.findById(id);
    await this.repository.delete(id);
    this.cacheManager.del(`meat_type_${id}`);
    return entity;
  }
}
