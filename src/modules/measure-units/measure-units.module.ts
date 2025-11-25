import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MeasureUnitsResolver } from './measure-units.resolver';
import { MeasureUnitsService } from './measure-units.service';
import { MeasureUnit } from './entities/measure-unit.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MeasureUnit])],
  providers: [MeasureUnitsResolver, MeasureUnitsService],
  exports: [MeasureUnitsService],
})
export class MeasureUnitsModule {}
