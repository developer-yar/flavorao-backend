import { Injectable, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SubcategoryRecipe } from './entities/subcategory-recipe.entity';
import { CreateSubcategoryRecipeInput } from './dto/create-subcategory-recipe.input';

@Injectable()
export class SubcategoriesRecipesService {
  constructor(
    @InjectRepository(SubcategoryRecipe)
    private readonly repository: Repository<SubcategoryRecipe>,
  ) {}

  async create(input: CreateSubcategoryRecipeInput) {
    const entity = this.repository.create(input);
    return this.repository.save(entity);
  }

  async findAll(): Promise<SubcategoryRecipe[]> {
    return this.repository.find({ relations: ['subcategory', 'recipe'] });
  }

  async remove(subcategoryId: number, recipeId: number) {
    await this.repository.delete({ subcategoryId, recipeId });
    return true;
  }
}
