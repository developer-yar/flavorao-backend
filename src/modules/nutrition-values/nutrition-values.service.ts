import { Injectable, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cache } from 'cache-manager';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { NutritionValue } from './entities/nutrition-value.entity';
import { CreateNutritionValueInput } from './dto/create-nutrition-value.input';
import { UpdateNutritionValueInput } from './dto/update-nutrition-value.input';

@Injectable()
export class NutritionValuesService {
  constructor(
    @InjectRepository(NutritionValue)
    private readonly repository: Repository<NutritionValue>,
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
  ) {}

  async create(input: CreateNutritionValueInput) {
    const entity = this.repository.create(input);
    return this.repository.save(entity);
  }

  async findAll(): Promise<NutritionValue[]> {
    const cacheKey = 'nutrition_values_all';
    let entities = await this.cacheManager.get<NutritionValue[]>(cacheKey);
    if (!entities) {
      entities = await this.repository.find({ relations: ['recipe'] });
      await this.cacheManager.set(cacheKey, entities, 300);
    }
    return entities;
  }

  // async findById(id: number): Promise<NutritionValue> {
  //   const cacheKey = `nutrition_value_${id}`;
  //   let entity = await this.cacheManager.get<NutritionValue>(cacheKey);
  //   if (!entity) {
  //     entity = await this.repository.findOne({ where: { id }, relations: ['recipe'] });
  //     await this.cacheManager.set(cacheKey, entity, 300);
  //   }
  //   return entity;
  // }

  // async update(id: number, input: UpdateNutritionValueInput) {
  //   await this.repository.update(id, input);
  //   this.cacheManager.del(`nutrition_value_${id}`);
  //   return this.findById(id);
  // }

  // async remove(id: number) {
  //   const entity = await this.findById(id);
  //   await this.repository.delete(id);
  //   this.cacheManager.del(`nutrition_value_${id}`);
  //   return entity;
  // }

  async getCalories(nutritionValue: NutritionValue) {
    const { proteins, fats, carbohydrates } = nutritionValue;
    const calories = Math.ceil(proteins * 4 + fats * 9 + carbohydrates * 4);
    return calories;
  }
}
