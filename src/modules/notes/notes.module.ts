import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotesResolver } from './notes.resolver';
import { NotesService } from './notes.service';
import { Note } from './entities/note.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Note])],
  providers: [NotesResolver, NotesService],
  exports: [NotesService],
})
export class NotesModule {}
