import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SubcategoriesResolver } from './subcategories.resolver';
import { SubcategoriesService } from './subcategories.service';
import { Subcategory } from './entities/subcategory.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Subcategory])],
  providers: [SubcategoriesResolver, SubcategoriesService],
  exports: [SubcategoriesService],
})
export class SubcategoriesModule {}
