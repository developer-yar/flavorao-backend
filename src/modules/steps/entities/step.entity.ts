import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne } from 'typeorm';
import { Recipe } from '@modules/recipes/entities/recipe.entity';

@Entity('steps')
@ObjectType()
export class Step {
  @PrimaryGeneratedColumn()
  @Field(() => Int)
  id: number;

  @Column()
  @Field(() => Int)
  recipeId: number;

  @Column()
  @Field(() => Int)
  stepNumber: number;

  @Column('text')
  @Field()
  description: string;

  @Column({ type: 'text', nullable: true })
  @Field({ nullable: true })
  imageUrl: string;

  @CreateDateColumn()
  @Field()
  createdAt: Date;

  @ManyToOne(() => Recipe, (recipe) => recipe.steps)
  @Field(() => Recipe)
  recipe: Recipe;
}
