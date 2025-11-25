import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cache } from 'cache-manager';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Category } from './entities/category.entity';
import { ConfigService } from '@nestjs/config';
import { FileStorageService } from '@file-storage/file-storage.service';
import { CACHE_KEYS } from '@common/consts/cache-keys';
import { FILE_STORAGE } from '@file-storage/file-storage.module';
import { SubcategoriesService } from '@modules/subcategories/subcategories.service';

@Injectable()
export class CategoriesService {
  private readonly filesPath: string;

  constructor(
    @InjectRepository(Category)
    private readonly repository: Repository<Category>,
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
    private readonly configService: ConfigService,
    @Inject(FILE_STORAGE) private readonly fileStorageService: FileStorageService,
    private readonly subcategoriesService: SubcategoriesService,
  ) {
    this.filesPath = this.configService.getOrThrow<string>('files.path');
  }

  async findAll(): Promise<Category[]> {
    const cacheKey = CACHE_KEYS.CATEGORIES;

    let categories = await this.cacheManager.get<Category[]>(cacheKey);

    if (!categories) {
      const categories = await this.repository.find({ relations: ['subcategories'] });

      await this.cacheManager.set(cacheKey, categories, 300);
    }

    return categories;
  }

  async findBySlug(slug: string): Promise<Category | null> {
    const cacheKey = `${CACHE_KEYS.CATEGORY}_${slug}`;

    let category = await this.cacheManager.get<Category>(cacheKey);

    if (!category) {
      category = await this.repository.findOne({
        where: { slug },
        relations: ['subcategories'],
      });

      if (!category) throw new NotFoundException('Category not found');

      await this.cacheManager.set(cacheKey, category, 300);
    }

    return category;
  }

  async getUrlBySlug(categorySlug: string): Promise<string> {
    const category = await this.findBySlug(categorySlug);
    if (!category) return '';

    const subcategorySlug = category.subcategories?.[0]?.slug;

    return subcategorySlug ? `/${categorySlug}/${subcategorySlug}` : `/${categorySlug}`;
  }

  getIconUrl(iconName: string) {
    if (!iconName) return null;
    return this.fileStorageService.getFileUrlFor('icons', iconName);
  }
}
