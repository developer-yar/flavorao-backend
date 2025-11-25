import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from 'typeorm';
import { Recipe } from '@modules/recipes/entities/recipe.entity';

@Entity('garnish_types')
@ObjectType()
export class GarnishType {
  @PrimaryGeneratedColumn()
  @Field(() => Int)
  id: number;

  @Column({ unique: true })
  @Field()
  title: string;

  @CreateDateColumn()
  @Field()
  createdAt: Date;

  @OneToMany(() => Recipe, (recipe) => recipe.garnishType)
  @Field(() => [Recipe], { nullable: true })
  recipes: Recipe[];
}
