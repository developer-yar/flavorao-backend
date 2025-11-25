import { ObjectType, Field, Int } from '@nestjs/graphql';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  ManyToMany,
} from 'typeorm';
import { Category } from '@modules/categories/entities/category.entity';
import { SubcategoryRecipe } from '@modules/subcategories-recipes/entities/subcategory-recipe.entity';

@Entity('subcategories')
@ObjectType()
export class Subcategory {
  @PrimaryGeneratedColumn()
  @Field(() => Int)
  id: number;

  @Column()
  @Field(() => Int)
  categoryId: number;

  @Column()
  @Field()
  title: string;

  @Column()
  @Field()
  slug: string;

  @CreateDateColumn()
  @Field()
  createdAt: Date;

  @ManyToOne(() => Category, (category) => category.subcategories)
  @JoinColumn()
  @Field(() => Category)
  category: Category;

  @ManyToMany(() => SubcategoryRecipe, (subcategoryRecipe) => subcategoryRecipe.subcategory)
  subcategoryRecipes: SubcategoryRecipe[];
}
