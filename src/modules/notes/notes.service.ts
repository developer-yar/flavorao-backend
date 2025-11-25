import { Injectable, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cache } from 'cache-manager';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Note } from './entities/note.entity';
import { CreateNoteInput } from './dto/create-note.input';
import { UpdateNoteInput } from './dto/update-note.input';
import { getSkipNumber } from '@common/helpers/get-skip-number';
import { getPageArray } from '@common/helpers/get-page-array';
import { NotePage } from './types/note-page.type';

@Injectable()
export class NotesService {
  constructor(
    @InjectRepository(Note)
    private readonly notesRepository: Repository<Note>,
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
  ) {}

  async create(input: CreateNoteInput) {
    const entity = this.notesRepository.create(input);
    return this.notesRepository.save(entity);
  }

  async findAll(): Promise<Note[]> {
    const cacheKey = 'notes_all';
    let entities = await this.cacheManager.get<Note[]>(cacheKey);
    if (!entities) {
      entities = await this.notesRepository.find({ relations: ['user'] });
      await this.cacheManager.set(cacheKey, entities, 300);
    }
    return entities;
  }

  async findById(id: number): Promise<Note> {
    const cacheKey = `note_${id}`;
    let entity = await this.cacheManager.get<Note>(cacheKey);
    if (!entity) {
      entity = await this.notesRepository.findOne({ where: { id }, relations: ['user'] });
      await this.cacheManager.set(cacheKey, entity, 300);
    }
    return entity;
  }

  async update(id: number, input: UpdateNoteInput) {
    await this.notesRepository.update(id, input);
    this.cacheManager.del(`note_${id}`);
    return this.findById(id);
  }

  async remove(id: number) {
    const entity = await this.findById(id);
    await this.notesRepository.delete(id);
    this.cacheManager.del(`note_${id}`);
    return entity;
  }

  async getNotesByUserId(userId: number, page: number, limit: number): Promise<NotePage> {
    const [recipes, totalCount] = await this.notesRepository.findAndCount({
      where: { userId },
      skip: getSkipNumber(page, limit),
      take: limit,
      order: { createdAt: 'DESC' },
    });

    return getPageArray(recipes, totalCount, page, limit);
  }

  async getNotesCountByUserId(userId: number): Promise<number> {
    return this.notesRepository.countBy({ userId });
  }
}
