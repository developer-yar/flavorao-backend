import { Resolver, Query, ResolveField, Parent, Args } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';
import { SubcategoriesService } from './subcategories.service';
import { Subcategory } from './entities/subcategory.entity';

@UseGuards(JwtAuthGuard)
@Resolver(() => Subcategory)
export class SubcategoriesResolver {
  constructor(private readonly subcategoriesService: SubcategoriesService) {}

  @Query(() => [Subcategory], { name: 'subcategories' })
  async getAllSubcategories() {
    return this.subcategoriesService.findAll();
  }

  @Query(() => Subcategory, { name: 'subcategory' })
  async getSubcategoryBySlug(@Args('slug') slug: string) {
    return this.subcategoriesService.findBySlug(slug);
  }

  @ResolveField(() => String)
  async url(@Parent() subcategory: Subcategory): Promise<string> {
    return this.subcategoriesService.getUrlBySlug(subcategory.slug);
  }
}
