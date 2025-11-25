import { ObjectType, Field, Int, Float } from '@nestjs/graphql';
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne } from 'typeorm';
import { MeasureUnit } from '@modules/measure-units/entities/measure-unit.entity';
import { Recipe } from '@modules/recipes/entities/recipe.entity';

@Entity('ingredients')
@ObjectType()
export class Ingredient {
  @PrimaryGeneratedColumn()
  @Field(() => Int)
  id: number;

  @Column()
  @Field(() => Int)
  measureUnitId: number;

  @Column()
  @Field(() => Int)
  recipeId: number;

  @Column()
  @Field()
  title: string;

  @Column('numeric', { precision: 10, scale: 3 })
  @Field(() => Float)
  count: number;

  @CreateDateColumn()
  @Field()
  createdAt: Date;

  @ManyToOne(() => MeasureUnit, (measureUnit) => measureUnit.ingredients, { eager: true })
  @Field(() => MeasureUnit)
  measureUnit: MeasureUnit;

  @ManyToOne(() => Recipe, (recipe) => recipe.ingredients)
  @Field(() => Recipe)
  recipe: Recipe;
}
