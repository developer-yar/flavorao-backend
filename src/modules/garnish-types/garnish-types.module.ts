import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GarnishTypesResolver } from './garnish-types.resolver';
import { GarnishTypesService } from './garnish-types.service';
import { GarnishType } from './entities/garnish-type.entity';

@Module({
  imports: [TypeOrmModule.forFeature([GarnishType])],
  providers: [GarnishTypesResolver, GarnishTypesService],
  exports: [GarnishTypesService],
})
export class GarnishTypesModule {}
