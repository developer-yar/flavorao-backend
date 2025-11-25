import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from 'typeorm';
import { Ingredient } from '@modules/ingredients/entities/ingredient.entity';

@Entity('measure_units')
@ObjectType()
export class MeasureUnit {
  @PrimaryGeneratedColumn()
  @Field(() => Int)
  id: number;

  @Column({ unique: true })
  @Field()
  title: string;

  @CreateDateColumn()
  @Field()
  createdAt: Date;

  @OneToMany(() => Ingredient, (ingredient) => ingredient.measureUnit)
  @Field(() => [Ingredient], { nullable: true })
  ingredients: Ingredient[];
}
