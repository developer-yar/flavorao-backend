import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Entity, PrimaryColumn, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Recipe } from '@modules/recipes/entities/recipe.entity';
import { User } from '@modules/users/entities/user.entity';

@Entity('views')
@ObjectType()
export class View {
  @PrimaryColumn({ type: 'int' })
  @Field(() => Int)
  recipeId: number;

  @PrimaryColumn({ type: 'int' })
  @Field(() => Int)
  userId: number;

  @CreateDateColumn()
  @Field()
  createdAt: Date;

  @ManyToOne(() => Recipe, (recipe) => recipe.views)
  @JoinColumn()
  @Field(() => Recipe)
  recipe: Recipe;

  @ManyToOne(() => User, (user) => user.views)
  @JoinColumn()
  @Field(() => User)
  user: User;
}
