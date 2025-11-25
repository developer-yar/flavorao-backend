import { ObjectType, Field, Int } from '@nestjs/graphql';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToOne,
  OneToMany,
  Index,
} from 'typeorm';
import { User } from '@modules/users/entities/user.entity';
import { MeatType } from '@modules/meat-types/entities/meat-type.entity';
import { GarnishType } from '@modules/garnish-types/entities/garnish-type.entity';
import { NutritionValue } from '@modules/nutrition-values/entities/nutrition-value.entity';
import { Ingredient } from '@modules/ingredients/entities/ingredient.entity';
import { Step } from '@modules/steps/entities/step.entity';
import { SubcategoryRecipe } from '@modules/subcategories-recipes/entities/subcategory-recipe.entity';
import { Like } from '@modules/likes/entities/like.entity';
import { Bookmark } from '@modules/bookmarks/entities/bookmark.entity';
import { Comment } from '@modules/comments/entities/comment.entity';
import { Recommendation } from '@modules/recommendations/entities/recommendation.entity';
import { View } from '@modules/views/entities/view.entity';

@Entity('recipes')
@ObjectType()
export class Recipe {
  @PrimaryGeneratedColumn()
  @Field(() => Int)
  id: number;

  @Column({ nullable: true })
  @Field(() => Int, { nullable: true })
  @Index()
  userId: number;

  @Column({ nullable: true })
  @Field(() => Int, { nullable: true })
  meatTypeId: number;

  @Column({ nullable: true })
  @Field(() => Int, { nullable: true })
  garnishTypeId: number;

  @Column()
  @Field()
  title: string;

  @Column({ unique: true })
  @Field()
  slug: string;

  @Column({ type: 'text', nullable: true })
  @Field({ nullable: true })
  description: string;

  @Column({ type: 'text', nullable: true })
  @Field({ nullable: true })
  imageUrl: string;

  @Column({ nullable: true })
  @Field(() => Int, { nullable: true })
  portions: number;

  @Column({ nullable: true })
  @Field(() => Int, { nullable: true })
  timeMinutes: number;

  @CreateDateColumn()
  @Field()
  createdAt: Date;

  @UpdateDateColumn()
  @Field()
  updatedAt: Date;

  @ManyToOne(() => User, (user) => user.recipes, { nullable: true })
  @Field(() => User, { nullable: true })
  user: User;

  @ManyToOne(() => MeatType, (meatType) => meatType.recipes, { nullable: true })
  @Field(() => MeatType, { nullable: true })
  meatType: MeatType;

  @ManyToOne(() => GarnishType, (garnishType) => garnishType.recipes, { nullable: true })
  @Field(() => GarnishType, { nullable: true })
  garnishType: GarnishType;

  @OneToOne(() => NutritionValue, (nutritionValue) => nutritionValue.recipe, {
    nullable: true,
    cascade: true,
  })
  @Field(() => NutritionValue, { nullable: true })
  nutritionValue: NutritionValue;

  @OneToMany(() => Ingredient, (ingredient) => ingredient.recipe, { cascade: true })
  @Field(() => [Ingredient], { nullable: true })
  ingredients: Ingredient[];

  @OneToMany(() => Step, (step) => step.recipe, { cascade: true })
  @Field(() => [Step], { nullable: true })
  steps: Step[];

  @OneToMany(() => SubcategoryRecipe, (subcategoryRecipe) => subcategoryRecipe.recipe)
  @Field(() => [SubcategoryRecipe], { nullable: true })
  subcategoryRecipes: SubcategoryRecipe[];

  @OneToMany(() => View, (view) => view.recipe)
  @Field(() => [View], { nullable: true })
  views: View[];

  @OneToMany(() => Like, (like) => like.recipe)
  @Field(() => [Like], { nullable: true })
  likes: Like[];

  @OneToMany(() => Bookmark, (bookmark) => bookmark.recipe)
  @Field(() => [Bookmark], { nullable: true })
  bookmarks: Bookmark[];

  @OneToMany(() => Comment, (comment) => comment.recipe)
  @Field(() => [Comment], { nullable: true })
  comments: Comment[];

  @OneToMany(() => Recommendation, (recommendation) => recommendation.recipe)
  @Field(() => [Recommendation], { nullable: true })
  recommendations: Recommendation[];
}
