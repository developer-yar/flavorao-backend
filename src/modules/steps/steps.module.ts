import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StepsResolver } from './steps.resolver';
import { StepsService } from './steps.service';
import { Step } from './entities/step.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Step])],
  providers: [StepsResolver, StepsService],
  exports: [StepsService],
})
export class StepsModule {}
