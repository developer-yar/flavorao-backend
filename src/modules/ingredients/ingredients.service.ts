import { Injectable, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cache } from 'cache-manager';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Ingredient } from './entities/ingredient.entity';
import { CreateIngredientInput } from './dto/create-ingredient.input';
import { UpdateIngredientInput } from './dto/update-ingredient.input';

@Injectable()
export class IngredientsService {
  constructor(
    @InjectRepository(Ingredient)
    private readonly repository: Repository<Ingredient>,
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
  ) {}

  async create(input: CreateIngredientInput) {
    const entity = this.repository.create(input);
    return this.repository.save(entity);
  }

  async findAll(): Promise<Ingredient[]> {
    const cacheKey = 'ingredients_all';
    let entities = await this.cacheManager.get<Ingredient[]>(cacheKey);
    if (!entities) {
      entities = await this.repository.find({ relations: ['measureUnit', 'recipe'] });
      await this.cacheManager.set(cacheKey, entities, 300);
    }
    return entities;
  }

  async findById(id: number): Promise<Ingredient> {
    const cacheKey = `ingredient_${id}`;
    let entity = await this.cacheManager.get<Ingredient>(cacheKey);
    if (!entity) {
      entity = await this.repository.findOne({
        where: { id },
        relations: ['measureUnit', 'recipe'],
      });
      await this.cacheManager.set(cacheKey, entity, 300);
    }
    return entity;
  }

  async update(id: number, input: UpdateIngredientInput) {
    await this.repository.update(id, input);
    this.cacheManager.del(`ingredient_${id}`);
    return this.findById(id);
  }

  async remove(id: number) {
    const entity = await this.findById(id);
    await this.repository.delete(id);
    this.cacheManager.del(`ingredient_${id}`);
    return entity;
  }
}
