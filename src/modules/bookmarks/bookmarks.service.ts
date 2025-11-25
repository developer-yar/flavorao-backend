import { Injectable, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Bookmark } from './entities/bookmark.entity';
import { ToggleBookmark } from './types/toggle-bookmark.type';
import { RemoveBookmark } from './types/remove-bookmark.type';
import { BookmarkPrimaryKey } from './types/bookmark-primary-key';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';
import { CACHE_KEYS } from '@common/consts/cache-keys';
import { CreateBookmark } from './types/create-bookmark.type';

@Injectable()
export class BookmarksService {
  constructor(
    @InjectRepository(Bookmark)
    private readonly bookmarksRepository: Repository<Bookmark>,
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
  ) {}

  async toggleBookmark(bookmark: BookmarkPrimaryKey): Promise<ToggleBookmark> {
    const existingBookmark = await this.bookmarksRepository.findOne({ where: bookmark });
    if (!existingBookmark) {
      const { recipeId } = await this.createBookmark(bookmark);
      return { isBookmarked: true, recipeId };
    } else {
      const { recipeId } = await this.removeBookmark(bookmark);
      return { isBookmarked: false, recipeId };
    }
  }

  async createBookmark(bookmark: BookmarkPrimaryKey): Promise<CreateBookmark> {
    await this.bookmarksRepository.save(bookmark);

    await this.cacheManager.del(`${CACHE_KEYS.USER_PROFILE}${bookmark.userId}`);

    const { recipeId } = bookmark;
    return { recipeId };
  }

  async removeBookmark(bookmark: BookmarkPrimaryKey): Promise<RemoveBookmark> {
    await this.bookmarksRepository.delete(bookmark);

    await this.cacheManager.del(`${CACHE_KEYS.USER_PROFILE}${bookmark.userId}`);

    const { recipeId } = bookmark;
    return { recipeId };
  }

  async findAll(): Promise<Bookmark[]> {
    return this.bookmarksRepository.find({ relations: ['recipe', 'user'] });
  }

  // async getBookmarksByUserId(userId: number, page: number, limit: number): Promise<NotePage> {
  //   const [recipes, totalCount] = await this.notesRepository.findAndCount({
  //     where: { userId },
  //     skip: getSkipNumber(page, limit),
  //     take: limit,
  //     order: { createdAt: 'DESC' },
  //   });

  //   return getPageArray(recipes, totalCount, page, limit);
  // }

  async getBookmarksCountByUserId(userId: number): Promise<number> {
    return this.bookmarksRepository.countBy({ userId });
  }
}
