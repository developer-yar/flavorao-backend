import { CACHE_KEYS } from '@common/consts/cache-keys';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cache } from 'cache-manager';

import { FILE_STORAGE } from '@file-storage/file-storage.module';
import { IFileStorageService } from '@file-storage/file-storage.interface';
import { RecipeDraft } from './entities/recipe-draft.entity';
import { CreateRecipeDraftDto } from './dto/create-recipe-draft.dto';
import { UpdateRecipeDraftDto } from './dto/update-recipe-draft.dto';
import { generateSlug } from '@common/helpers/generate-slug';
import { RecipeDraftForm } from './types/recipe-draft-form.type';
import { RecipeDraftPreviewPage } from './types/recipe-draft-page.type';
import { getSkipNumber } from '@common/helpers/get-skip-number';
import { getPageArray } from '@common/helpers/get-page-array';

@Injectable()
export class RecipeDraftsService {
  constructor(
    @InjectRepository(RecipeDraft)
    private readonly recipeDraftsRepository: Repository<RecipeDraft>,
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
    @Inject(FILE_STORAGE) private readonly fileStorageService: IFileStorageService,
  ) {}

  async create(input: CreateRecipeDraftDto, userId: number): Promise<RecipeDraft> {
    const {
      title,
      imageUrl,
      subcategoriesId,
      description,
      portions,
      time,
      garnishTypeId,
      meatTypeId,
      ingredients,
      nutritionValue,
      steps,
    } = input;

    const slug = generateSlug(title);

    const relatedDraftEntities = {
      imageUrl,
      subcategoriesId,
      description,
      portions,
      time,
      garnishTypeId,
      meatTypeId,
      ingredients,
      nutritionValue,
      steps,
    };

    const recipeDraft = { title, userId, slug, relatedDraftEntities };

    const entity = this.recipeDraftsRepository.create(recipeDraft);

    return this.recipeDraftsRepository.save(entity);
  }

  async update(input: UpdateRecipeDraftDto): Promise<RecipeDraftForm> {
    const id = input.recipeDraftId;
    await this.recipeDraftsRepository.update(id, input);
    await this.cacheManager.del(`${CACHE_KEYS.DRAFT}${id}`);
    return this.getRecipeDraftFormById(input.recipeDraftId);
  }

  async remove(id: number): Promise<RecipeDraft> {
    const recipe = await this.recipeDraftsRepository.findOne({ where: { id } });
    await this.recipeDraftsRepository.delete(id);
    await this.cacheManager.del(`${CACHE_KEYS.RECIPE}${id}`);
    return recipe;
  }

  async getDrafts(): Promise<RecipeDraft[]> {
    const cacheKey = CACHE_KEYS.DRAFTS;
    let drafts = await this.cacheManager.get<RecipeDraft[]>(cacheKey);

    if (!drafts) {
      drafts = await this.recipeDraftsRepository.find({
        relations: ['user'],
      });
      await this.cacheManager.set(cacheKey, drafts, 300);
    }

    return drafts;
  }

  async getRecipeDraftsByUserId(
    userId: number,
    page: number,
    limit: number,
  ): Promise<RecipeDraftPreviewPage> {
    const [recipeDrafts, totalCount] = await this.recipeDraftsRepository.findAndCount({
      where: { userId },
      skip: getSkipNumber(page, limit),
      take: limit,
      order: { createdAt: 'DESC' },
    });

    const recipeDraftsPreview = recipeDrafts.map((recipeDraft) => ({
      id: recipeDraft.id,
      title: recipeDraft.title,
      description: recipeDraft.relatedDraftEntities.description,
      imageUrl: recipeDraft.relatedDraftEntities.imageUrl,
    }));

    return getPageArray(recipeDraftsPreview, totalCount, page, limit);
  }

  async getRecipeDraftFormById(id: number): Promise<RecipeDraftForm> {
    const draft = await this.recipeDraftsRepository.findOne({ where: { id } });

    if (!draft) {
      throw new Error(`Draft with id ${id} not found`);
    }

    // const related = {
    //   imageUrl: draft.relatedDraftEntities.imageUrl,
    //   subcategoriesId: draft.relatedDraftEntities.subcategoriesId,
    //   description: draft.relatedDraftEntities.description,
    //   portions: draft.relatedDraftEntities.portions,
    //   time: draft.relatedDraftEntities.time,
    //   garnishTypeId: draft.relatedDraftEntities.garnishTypeId,
    //   meatTypeId: draft.relatedDraftEntities.meatTypeId,
    //   ingredients: draft.relatedDraftEntities.ingredients.map((ingredient) => ({
    //     title: ingredient.title,
    //     count: ingredient.count,
    //     measureUnitId: ingredient.measureUnitId,
    //   })),
    //   nutritionValue: {
    //     proteins: draft.relatedDraftEntities.nutritionValue.proteins,
    //     fats: draft.relatedDraftEntities.nutritionValue.fats,
    //     carbohydrates: draft.relatedDraftEntities.nutritionValue.carbohydrates,
    //   },
    //   steps: draft.relatedDraftEntities.steps.map((step) => ({
    //     imageUrl: step.imageUrl,
    //     description: step.description,
    //   })),
    // };

    return {
      id: draft.id,
      title: draft.title,
      slug: draft.slug,
      userId: draft.userId,
      ...draft.relatedDraftEntities,
    };
  }

  async getRecipeDraftsCountByUserId(userId: number): Promise<number> {
    return this.recipeDraftsRepository.countBy({ userId });
  }
}
