import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Entity, PrimaryColumn, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '@modules/users/entities/user.entity';
import { Recipe } from '@modules/recipes/entities/recipe.entity';

@Entity('recommendations')
@ObjectType()
export class Recommendation {
  @PrimaryColumn({ type: 'int' })
  @Field(() => Int)
  userId: number;

  @PrimaryColumn({ type: 'int' })
  @Field(() => Int)
  recipeId: number;

  @CreateDateColumn()
  @Field()
  createdAt: Date;

  @ManyToOne(() => User, (user) => user.recommendations)
  @JoinColumn()
  @Field(() => User)
  user: User;

  @ManyToOne(() => Recipe, (recipe) => recipe.recommendations)
  @JoinColumn()
  @Field(() => Recipe)
  recipe: Recipe;
}
