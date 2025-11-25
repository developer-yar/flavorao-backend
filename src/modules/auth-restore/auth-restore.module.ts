import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthRestore } from './entities/auth-restore.entity';
import { AuthRestoreService } from './auth-restore.service';

@Module({
  imports: [TypeOrmModule.forFeature([AuthRestore])],
  providers: [AuthRestoreService],
  exports: [AuthRestoreService],
})
export class AuthRestoreModule {}
