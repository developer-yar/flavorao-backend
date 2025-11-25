import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { IngredientsService } from './ingredients.service';
import { Ingredient } from './entities/ingredient.entity';
import { CreateIngredientInput } from './dto/create-ingredient.input';
import { UpdateIngredientInput } from './dto/update-ingredient.input';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';

@Resolver(() => Ingredient)
export class IngredientsResolver {
  constructor(private readonly ingredientsService: IngredientsService) {}

  @Mutation(() => Ingredient)
  @UseGuards(JwtAuthGuard)
  createIngredient(@Args('createIngredientInput') createIngredientInput: CreateIngredientInput) {
    return this.ingredientsService.create(createIngredientInput);
  }

  @Query(() => [Ingredient], { name: 'ingredients' })
  @UseGuards(JwtAuthGuard)
  findAll() {
    return this.ingredientsService.findAll();
  }

  @Query(() => Ingredient, { name: 'ingredient' })
  @UseGuards(JwtAuthGuard)
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.ingredientsService.findById(id);
  }

  @Mutation(() => Ingredient)
  @UseGuards(JwtAuthGuard)
  updateIngredient(@Args('updateIngredientInput') updateIngredientInput: UpdateIngredientInput) {
    return this.ingredientsService.update(updateIngredientInput.id, updateIngredientInput);
  }

  @Mutation(() => Ingredient)
  @UseGuards(JwtAuthGuard)
  removeIngredient(@Args('id', { type: () => Int }) id: number) {
    return this.ingredientsService.remove(id);
  }
}
