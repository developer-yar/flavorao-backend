import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NutritionValuesResolver } from './nutrition-values.resolver';
import { NutritionValuesService } from './nutrition-values.service';
import { NutritionValue } from './entities/nutrition-value.entity';

@Module({
  imports: [TypeOrmModule.forFeature([NutritionValue])],
  providers: [NutritionValuesResolver, NutritionValuesService],
  exports: [NutritionValuesService],
})
export class NutritionValuesModule {}
