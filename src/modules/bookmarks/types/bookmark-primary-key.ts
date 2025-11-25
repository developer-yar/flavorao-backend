import { Bookmark } from '../entities/bookmark.entity';

export type BookmarkPrimaryKey = Pick<Bookmark, 'recipeId' | 'userId'>;
