import { ObjectType, Field, Int } from '@nestjs/graphql';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Recipe } from '@modules/recipes/entities/recipe.entity';
import { User } from '@modules/users/entities/user.entity';

@Entity('comments')
@ObjectType()
export class Comment {
  @PrimaryGeneratedColumn()
  @Field(() => Int)
  id: number;

  @Column({ nullable: true })
  @Field(() => Int, { nullable: true })
  parentCommentId: number;

  @Column()
  @Field(() => Int)
  recipeId: number;

  @Column()
  @Field(() => Int)
  userId: number;

  @Column('text')
  @Field()
  text: string;

  @CreateDateColumn()
  @Field()
  createdAt: Date;

  @ManyToOne(() => Comment, (comment) => comment.children, { nullable: true })
  @JoinColumn({ name: 'parent_comment_id' })
  @Field(() => Comment, { nullable: true })
  parentComment: Comment;

  @OneToMany(() => Comment, (comment) => comment.parentComment)
  @Field(() => [Comment], { nullable: true })
  children: Comment[];

  @ManyToOne(() => Recipe, (recipe) => recipe.comments)
  @JoinColumn()
  @Field(() => Recipe)
  recipe: Recipe;

  @ManyToOne(() => User, (user) => user.comments)
  @JoinColumn()
  @Field(() => User)
  user: User;
}
