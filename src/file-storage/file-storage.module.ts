import { Module, Global } from '@nestjs/common';
import { FileStorageService } from './file-storage.service';

export const FILE_STORAGE = 'FILE_STORAGE';

@Global()
@Module({
  providers: [
    {
      provide: FILE_STORAGE,
      useClass: FileStorageService,
    },
  ],
  exports: [FILE_STORAGE],
})
export class FileStorageModule {}
