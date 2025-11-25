import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IngredientsResolver } from './ingredients.resolver';
import { IngredientsService } from './ingredients.service';
import { Ingredient } from './entities/ingredient.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Ingredient])],
  providers: [IngredientsResolver, IngredientsService],
  exports: [IngredientsService],
})
export class IngredientsModule {}
