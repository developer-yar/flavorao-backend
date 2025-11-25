import { CACHE_KEYS } from '@common/consts/cache-keys';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cache } from 'cache-manager';

import { CreateRecipeInput } from './dto/create-recipe.input';
import { UpdateRecipeInput } from './dto/update-recipe.input';
import { Recipe } from './entities/recipe.entity';
import { Like } from '@modules/likes/entities/like.entity';
import { Bookmark } from '@modules/bookmarks/entities/bookmark.entity';
import { View } from '@modules/views/entities/view.entity';
import { Category } from '@modules/categories/entities/category.entity';
import { Subcategory } from '@modules/subcategories/entities/subcategory.entity';
import { RecipePage } from './types/recipe-page.type';
import { GetRecipesFilterDto } from './dto/get-recipes-filter.dto';
import { RecipeRecommendedBy } from './types/recipe-recommended-by';
import { FILE_STORAGE } from '@file-storage/file-storage.module';
import { getUniqueValuesById } from '@common/helpers/get-unique-values-by-id';
import { RecipeCounts } from './types/recipe-counts.type';
import { IFileStorageService } from '@file-storage/file-storage.interface';
import { getPageArray } from '@common/helpers/get-page-array';
import { getSkipNumber } from '@common/helpers/get-skip-number';

@Injectable()
export class RecipesService {
  constructor(
    @InjectRepository(Recipe)
    private readonly recipesRepository: Repository<Recipe>,
    @InjectRepository(Like)
    private readonly likesRepository: Repository<Like>,
    @InjectRepository(Bookmark)
    private readonly bookmarksRepository: Repository<Bookmark>,
    @InjectRepository(View)
    private readonly viewsRepository: Repository<View>,
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
    @Inject(FILE_STORAGE) private readonly fileStorageService: IFileStorageService,
  ) {}

  async create(input: CreateRecipeInput): Promise<Recipe> {
    const entity = this.recipesRepository.create(input);
    return this.recipesRepository.save(entity);
  }

  async update(id: number, input: UpdateRecipeInput): Promise<Recipe> {
    await this.recipesRepository.update(id, input);
    await this.cacheManager.del(`${CACHE_KEYS.RECIPE}${id}`);
    return this.getRecipeById(id);
  }

  async remove(id: number): Promise<Recipe> {
    const recipe = await this.getRecipeById(id);
    await this.recipesRepository.delete(id);
    await this.cacheManager.del(`${CACHE_KEYS.RECIPE}${id}`);
    return recipe;
  }

  async getRecipes(input?: GetRecipesFilterDto): Promise<RecipePage> {
    const cacheKey = CACHE_KEYS.RECIPES;

    if (!input || Object.keys(input).length === 0) {
      let recipes = await this.cacheManager.get<Recipe[]>(cacheKey);
      if (!recipes) {
        recipes = await this.recipesRepository.find({
          relations: ['user', 'meatType', 'garnishType'],
        });
        await this.cacheManager.set(cacheKey, recipes, 300);
      }

      const items = recipes.map((item) => ({
        ...item,
        imageUrl: this.fileStorageService.getFileUrl(`/images/recipes/${item.imageUrl}`),
      }));

      return getPageArray(items, recipes.length, 1, recipes.length);
    }

    const {
      searchString,
      meat,
      garnish,
      subcategoriesIds,
      sortBy,
      sortOrder,
      limit = 10,
      page = 1,
    } = input;

    const qb = this.recipesRepository
      .createQueryBuilder('recipe')
      .leftJoinAndSelect('recipe.user', 'user')
      .leftJoinAndSelect('recipe.meatType', 'meatType')
      .leftJoinAndSelect('recipe.garnishType', 'garnishType')
      .leftJoinAndSelect('recipe.subcategoryRecipes', 'subRec')
      .leftJoinAndSelect('subRec.subcategory', 'subcategory');

    if (searchString) {
      qb.andWhere('recipe.title ILIKE :search OR recipe.description ILIKE :search', {
        search: `%${searchString}%`,
      });
    }

    if (meat) qb.andWhere('meatType.title = :meat', { meat });
    if (garnish) qb.andWhere('garnishType.title = :garnish', { garnish });
    if (subcategoriesIds?.length)
      qb.andWhere('subcategory.id IN (:...ids)', { ids: subcategoriesIds });

    // if (sortBy === 'likes') {
    //   qb.leftJoin('recipe.likes', 'likes')
    //     .addSelect('COUNT(likes.id)', 'likesCount')
    //     .groupBy('recipe.id')
    //     .orderBy('likesCount', sortOrder ?? 'DESC');
    // } else {
    //   qb.orderBy(`recipe.${sortBy ?? 'createdAt'}`, sortOrder ?? 'DESC');
    // }

    qb.take(limit).skip(getSkipNumber(page, limit));

    const [items, totalCount] = await qb.getManyAndCount();

    return getPageArray(items, totalCount, page, limit);
  }

  async getRecipeById(id: number): Promise<Recipe> {
    const cacheKey = `${CACHE_KEYS.RECIPE}${id}`;
    let recipe = await this.cacheManager.get<Recipe>(cacheKey);

    if (!recipe) {
      recipe = await this.recipesRepository.findOne({
        where: { id },
        relations: [
          'user',
          'meatType',
          'garnishType',
          'nutritionValue',
          'ingredients',
          'steps',
          'comments',
        ],
      });

      if (!recipe) throw new NotFoundException('Recipe not found');

      await this.cacheManager.set(cacheKey, recipe, 300);
    }

    return recipe;
  }

  async getImageUrl(imageName: string): Promise<string> {
    if (!imageName) return null;
    return this.fileStorageService.getFileUrlFor('images/recipes', imageName);
  }

  async getCounts(recipeId: number): Promise<RecipeCounts> {
    const [likes, bookmarks, views] = await Promise.all([
      this.likesRepository.count({ where: { recipeId } }),
      this.bookmarksRepository.count({ where: { recipeId } }),
      this.viewsRepository.count({ where: { recipeId } }),
    ]);

    return { likes, bookmarks, views };
  }

  async getRecipesByUserId(userId: number, page: number, limit: number): Promise<RecipePage> {
    const [recipes, totalCount] = await this.recipesRepository.findAndCount({
      where: { userId },
      skip: getSkipNumber(page, limit),
      take: limit,
      order: { createdAt: 'DESC' },
    });

    return getPageArray(recipes, totalCount, page, limit);
  }

  async getRecipesCountByUserId(userId: number): Promise<number> {
    return this.recipesRepository.countBy({ userId });
  }

  private async getRecipeWithCategories(recipeId: number): Promise<Subcategory[]> {
    const recipe = await this.recipesRepository.findOne({
      where: { id: recipeId },
      relations: ['subcategoryRecipes.subcategory.category'],
    });

    if (!recipe) throw new NotFoundException('Recipe not found');

    return recipe.subcategoryRecipes.map((sr) => sr.subcategory);
  }

  async getUrl(recipeId: number, recipeSlug: string): Promise<string> {
    const subcategories = await this.getRecipeWithCategories(recipeId);
    const first = subcategories[0];
    if (!first) return `/${recipeSlug}`;
    return `/${first.category.slug}/${first.slug}/${recipeId}/${recipeSlug}`;
  }

  async getCategories(recipeId: number): Promise<Category[]> {
    const subs = await this.getRecipeWithCategories(recipeId);
    return getUniqueValuesById(subs.map((s) => s.category));
  }

  async getSubcategories(recipeId: number): Promise<Subcategory[]> {
    return this.getRecipeWithCategories(recipeId);
  }

  async getRecommendedBy(recipeId: number): Promise<RecipeRecommendedBy | null> {
    const recipe = await this.recipesRepository.findOne({
      where: { id: recipeId },
      relations: ['recommendations.user'],
    });

    const user = recipe?.recommendations[0]?.user;
    if (!user) return null;

    return {
      id: user.id,
      fullName: `${user.surname} ${user.name}`,
      avatarUrl: user.avatarUrl,
    };
  }

  async getIsBookmarked(recipeId: number, userId: number) {
    const entity = await this.bookmarksRepository.findOne({ where: { recipeId, userId } });
    return !!entity;
  }

  async getIsLiked(recipeId: number, userId: number) {
    const entity = this.likesRepository.findOne({ where: { recipeId, userId } });
    return !!entity;
  }
}
