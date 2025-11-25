import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MeatTypesResolver } from './meat-types.resolver';
import { MeatTypesService } from './meat-types.service';
import { MeatType } from './entities/meat-type.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MeatType])],
  providers: [MeatTypesResolver, MeatTypesService],
  exports: [MeatTypesService],
})
export class MeatTypesModule {}
