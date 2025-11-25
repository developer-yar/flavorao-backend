import { Resolver, Query, ResolveField, Parent, Args } from '@nestjs/graphql';
import { Inject, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';
import { CategoriesService } from './categories.service';
import { Category } from './entities/category.entity';
import { FILE_STORAGE } from '@file-storage/file-storage.module';
import { FileStorageService } from '@file-storage/file-storage.service';

@UseGuards(JwtAuthGuard)
@Resolver(() => Category)
export class CategoriesResolver {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Query(() => [Category], { name: 'categories' })
  async getAllCategories() {
    return this.categoriesService.findAll();
  }

  @Query(() => Category, { name: 'category' })
  async getCategoryBySlug(@Args('slug') slug: string) {
    return this.categoriesService.findBySlug(slug);
  }

  @ResolveField(() => String)
  async url(@Parent() category: Category): Promise<string> {
    return this.categoriesService.getUrlBySlug(category.slug);
  }

  @ResolveField(() => String, { nullable: true })
  iconUrl(@Parent() category: Category) {
    return this.categoriesService.getIconUrl(category.iconUrl);
  }
}
