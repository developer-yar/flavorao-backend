import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cache } from 'cache-manager';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Subcategory } from './entities/subcategory.entity';
import { CACHE_KEYS } from '@common/consts/cache-keys';

@Injectable()
export class SubcategoriesService {
  constructor(
    @InjectRepository(Subcategory)
    private readonly repository: Repository<Subcategory>,
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
  ) {}

  async findAll(): Promise<Subcategory[]> {
    const cacheKey = CACHE_KEYS.SUBCATEGORIES;
    let entities = await this.cacheManager.get<Subcategory[]>(cacheKey);

    if (!entities) {
      entities = await this.repository.find();
      await this.cacheManager.set(cacheKey, entities, 300);
    }

    return entities;
  }

  async findBySlug(slug: string): Promise<Subcategory | null> {
    const cacheKey = `${CACHE_KEYS.SUBCATEGORY}_${slug}`;
    let entity = await this.cacheManager.get<Subcategory>(cacheKey);

    if (!entity) {
      entity = await this.repository.findOne({
        where: { slug },
      });

      if (!entity) throw new NotFoundException('Subcategory not found');

      await this.cacheManager.set(cacheKey, entity, 300);
    }

    return entity;
  }

  async getUrlBySlug(subcategorySlug: string): Promise<string> {
    const subcategory = await this.repository.findOne({
      where: { slug: subcategorySlug },
      relations: ['category'],
    });
    if (!subcategory) return '';

    const categorySlug = subcategory.category?.slug ?? '';
    return `/${categorySlug}/${subcategory.slug}`;
  }
}
