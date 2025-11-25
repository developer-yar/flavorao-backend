import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Entity, PrimaryColumn, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Recipe } from '@modules/recipes/entities/recipe.entity';
import { User } from '@modules/users/entities/user.entity';

@Entity('bookmarks')
@ObjectType()
export class Bookmark {
  @PrimaryColumn({ type: 'int' })
  @Field(() => Int)
  recipeId: number;

  @PrimaryColumn({ type: 'int' })
  @Field(() => Int)
  userId: number;

  @CreateDateColumn()
  @Field()
  createdAt: Date;

  @ManyToOne(() => Recipe, (recipe) => recipe.bookmarks)
  @JoinColumn()
  @Field(() => Recipe)
  recipe: Recipe;

  @ManyToOne(() => User, (user) => user.bookmarks)
  @JoinColumn()
  @Field(() => User)
  user: User;
}
