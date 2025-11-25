import { Resolver, Mutation, Args, Int, Query } from '@nestjs/graphql';
import { BookmarksService } from './bookmarks.service';
import { Bookmark } from './entities/bookmark.entity';
import { ToggleBookmarkDto } from './dto/toggle-bookmark.dto';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';
import { CurrentUser } from '@common/decorators/current-user-decorator';
import { User } from '@modules/users/entities/user.entity';
import { ToggleBookmark } from './types/toggle-bookmark.type';
import { RemoveBookmark } from './types/remove-bookmark.type';
import { RemoveBookmarkDto } from './dto/remove-bookmark.dto';

@UseGuards(JwtAuthGuard)
@Resolver(() => Bookmark)
export class BookmarksResolver {
  constructor(private readonly bookmarksService: BookmarksService) {}

  @Mutation(() => ToggleBookmark)
  toggleBookmark(
    @Args('input') input: ToggleBookmarkDto,
    @CurrentUser() user: User,
  ): Promise<ToggleBookmark> {
    return this.bookmarksService.toggleBookmark({ recipeId: input.recipeId, userId: user.id });
  }

  @Mutation(() => RemoveBookmark)
  removeBookmark(
    @Args('input') input: RemoveBookmarkDto,
    @CurrentUser() user: User,
  ): Promise<RemoveBookmark> {
    return this.bookmarksService.removeBookmark({ recipeId: input.recipeId, userId: user.id });
  }

  @Query(() => [Bookmark], { name: 'bookmarks' })
  findAll() {
    return this.bookmarksService.findAll();
  }
}
