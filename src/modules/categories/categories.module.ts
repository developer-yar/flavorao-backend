import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CategoriesResolver } from './categories.resolver';
import { CategoriesService } from './categories.service';
import { Category } from './entities/category.entity';
import { SubcategoriesModule } from '@modules/subcategories/subcategories.module';

@Module({
  imports: [TypeOrmModule.forFeature([Category]), SubcategoriesModule],
  providers: [CategoriesResolver, CategoriesService],
  exports: [CategoriesService],
})
export class CategoriesModule {}
