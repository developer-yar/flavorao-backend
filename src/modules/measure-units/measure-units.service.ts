import { Injectable, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cache } from 'cache-manager';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { MeasureUnit } from './entities/measure-unit.entity';
import { CreateMeasureUnitInput } from './dto/create-measure-unit.input';
import { UpdateMeasureUnitInput } from './dto/update-measure-unit.input';

@Injectable()
export class MeasureUnitsService {
  constructor(
    @InjectRepository(MeasureUnit)
    private readonly repository: Repository<MeasureUnit>,
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
  ) {}

  async create(input: CreateMeasureUnitInput) {
    const entity = this.repository.create(input);
    return this.repository.save(entity);
  }

  async findAll(): Promise<MeasureUnit[]> {
    const cacheKey = 'measure_units_all';
    let entities = await this.cacheManager.get<MeasureUnit[]>(cacheKey);
    if (!entities) {
      entities = await this.repository.find();
      await this.cacheManager.set(cacheKey, entities, 300);
    }
    return entities;
  }

  async findById(id: number): Promise<MeasureUnit> {
    const cacheKey = `measure_unit_${id}`;
    let entity = await this.cacheManager.get<MeasureUnit>(cacheKey);
    if (!entity) {
      entity = await this.repository.findOne({ where: { id } });
      await this.cacheManager.set(cacheKey, entity, 300);
    }
    return entity;
  }

  async update(id: number, input: UpdateMeasureUnitInput) {
    await this.repository.update(id, input);
    this.cacheManager.del(`measure_unit_${id}`);
    return this.findById(id);
  }

  async remove(id: number) {
    const entity = await this.findById(id);
    await this.repository.delete(id);
    this.cacheManager.del(`measure_unit_${id}`);
    return entity;
  }
}
