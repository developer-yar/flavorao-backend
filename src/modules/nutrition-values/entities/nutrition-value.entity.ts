import { ObjectType, Field, Int, Float } from '@nestjs/graphql';
import { Entity, PrimaryColumn, Column, CreateDateColumn, OneToOne, JoinColumn } from 'typeorm';
import { Recipe } from '@modules/recipes/entities/recipe.entity';

@Entity('nutrition_values')
@ObjectType()
export class NutritionValue {
  @PrimaryColumn()
  @Field(() => Int)
  recipeId: number;

  @Column('numeric', { precision: 8, scale: 2 })
  @Field(() => Float)
  proteins: number;

  @Column('numeric', { precision: 8, scale: 2 })
  @Field(() => Float)
  fats: number;

  @Column('numeric', { precision: 8, scale: 2 })
  @Field(() => Float)
  carbohydrates: number;

  @CreateDateColumn()
  @Field()
  createdAt: Date;

  @OneToOne(() => Recipe, (recipe) => recipe.nutritionValue)
  @JoinColumn()
  @Field(() => Recipe)
  recipe: Recipe;
}
