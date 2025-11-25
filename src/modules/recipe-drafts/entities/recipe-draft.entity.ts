import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
} from 'typeorm';
import { ObjectType, Field, Int } from '@nestjs/graphql';
import { User } from '@modules/users/entities/user.entity';
import { RelatedDraftEntities } from '../types/related-draft-entities';

@Entity('recipe_drafts')
@ObjectType()
export class RecipeDraft {
  @PrimaryGeneratedColumn()
  @Field(() => Int)
  id: number;

  @Column({ nullable: true })
  @Field(() => Int, { nullable: true })
  userId: number;

  @Column()
  @Field()
  title: string;

  @Column()
  @Field()
  slug: string;

  @Column({ type: 'jsonb', nullable: true })
  relatedDraftEntities?: RelatedDraftEntities;

  @CreateDateColumn()
  @Field()
  createdAt: Date;

  @UpdateDateColumn()
  @Field()
  updatedAt: Date;

  @ManyToOne(() => User, (user) => user.recipeDrafts, { nullable: true })
  @Field(() => User, { nullable: true })
  user: User;
}
