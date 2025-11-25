import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from 'typeorm';
import { Subcategory } from '@modules/subcategories/entities/subcategory.entity';

@Entity('categories')
@ObjectType()
export class Category {
  @PrimaryGeneratedColumn()
  @Field(() => Int)
  id: number;

  @Column()
  @Field()
  title: string;

  @Column({ unique: true })
  @Field()
  slug: string;

  @Column({ type: 'text', nullable: true })
  @Field({ nullable: true })
  description: string;

  @Column({ nullable: true })
  @Field({ nullable: true })
  iconUrl: string;

  @CreateDateColumn()
  @Field()
  createdAt: Date;

  @OneToMany(() => Subcategory, (subcategory) => subcategory.category)
  @Field(() => [Subcategory], { nullable: true })
  subcategories: Subcategory[];
}
