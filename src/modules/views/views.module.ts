import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ViewsResolver } from './views.resolver';
import { ViewsService } from './views.service';
import { View } from './entities/view.entity';

@Module({
  imports: [TypeOrmModule.forFeature([View])],
  providers: [ViewsResolver, ViewsService],
  exports: [ViewsService],
})
export class ViewsModule {}
