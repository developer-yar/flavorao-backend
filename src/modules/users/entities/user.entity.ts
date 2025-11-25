import { ObjectType, Field, Int } from '@nestjs/graphql';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  OneToMany,
} from 'typeorm';
import { UserAuth } from '@modules/user-auth/entities/user-auth.entity';
import { Recipe } from '@modules/recipes/entities/recipe.entity';
import { Note } from '@modules/notes/entities/note.entity';
import { Follower } from '@modules/followers/entities/follower.entity';
import { Like } from '@modules/likes/entities/like.entity';
import { Bookmark } from '@modules/bookmarks/entities/bookmark.entity';
import { Comment } from '@modules/comments/entities/comment.entity';
import { Recommendation } from '@modules/recommendations/entities/recommendation.entity';
import { View } from '@modules/views/entities/view.entity';
import { RecipeDraft } from '@modules/recipe-drafts/entities/recipe-draft.entity';

@Entity('users')
@ObjectType()
export class User {
  @PrimaryGeneratedColumn()
  @Field(() => Int)
  id: number;

  @Column({ nullable: true })
  @Field({ nullable: true })
  surname: string;

  @Column({ nullable: true })
  @Field({ nullable: true })
  name: string;

  @Column({ type: 'text', nullable: true })
  @Field({ nullable: true })
  avatarUrl: string;

  @CreateDateColumn()
  @Field()
  createdAt: Date;

  @UpdateDateColumn()
  @Field()
  updatedAt: Date;

  @OneToOne(() => UserAuth, (userAuth) => userAuth.user, { cascade: true, eager: true })
  @Field(() => UserAuth)
  userAuth: UserAuth;

  @OneToMany(() => Recipe, (recipe) => recipe.user)
  @Field(() => [Recipe], { nullable: true })
  recipes: Recipe[];

  @OneToMany(() => RecipeDraft, (recipeDraft) => recipeDraft.user)
  @Field(() => [RecipeDraft], { nullable: true })
  recipeDrafts: RecipeDraft[];

  @OneToMany(() => Note, (note) => note.user)
  @Field(() => [Note], { nullable: true })
  notes: Note[];

  @OneToMany(() => Follower, (follower) => follower.follower)
  @Field(() => [Follower], { nullable: true })
  following: Follower[];

  @OneToMany(() => Follower, (follower) => follower.followee)
  @Field(() => [Follower], { nullable: true })
  followers: Follower[];

  @OneToMany(() => View, (view) => view.user)
  @Field(() => [View], { nullable: true })
  views: View[];

  @OneToMany(() => Like, (like) => like.user)
  @Field(() => [Like], { nullable: true })
  likes: Like[];

  @OneToMany(() => Bookmark, (bookmark) => bookmark.user)
  @Field(() => [Bookmark], { nullable: true })
  bookmarks: Bookmark[];

  @OneToMany(() => Comment, (comment) => comment.user)
  @Field(() => [Comment], { nullable: true })
  comments: Comment[];

  @OneToMany(() => Recommendation, (recommendation) => recommendation.user)
  @Field(() => [Recommendation], { nullable: true })
  recommendations: Recommendation[];
}
