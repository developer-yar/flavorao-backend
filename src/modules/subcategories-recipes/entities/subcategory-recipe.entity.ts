import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Entity, PrimaryColumn, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Subcategory } from '@modules/subcategories/entities/subcategory.entity';
import { Recipe } from '@modules/recipes/entities/recipe.entity';

@Entity('subcategories_recipes')
@ObjectType()
export class SubcategoryRecipe {
  @PrimaryColumn({ type: 'int' })
  @Field(() => Int)
  subcategoryId: number;

  @PrimaryColumn({ type: 'int' })
  @Field(() => Int)
  recipeId: number;

  @CreateDateColumn()
  @Field()
  createdAt: Date;

  @ManyToOne(() => Subcategory, (subcategory) => subcategory.subcategoryRecipes)
  @JoinColumn()
  @Field(() => Subcategory)
  subcategory: Subcategory;

  @ManyToOne(() => Recipe, (recipe) => recipe.subcategoryRecipes)
  @JoinColumn()
  @Field(() => Recipe)
  recipe: Recipe;
}
