import { Injectable, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cache } from 'cache-manager';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Comment } from './entities/comment.entity';
import { CreateCommentInput } from './dto/create-comment.input';
import { UpdateCommentInput } from './dto/update-comment.input';

@Injectable()
export class CommentsService {
  constructor(
    @InjectRepository(Comment)
    private readonly repository: Repository<Comment>,
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
  ) {}

  async create(input: CreateCommentInput) {
    const entity = this.repository.create(input);
    return this.repository.save(entity);
  }

  async findAll(): Promise<Comment[]> {
    const cacheKey = 'comments_all';
    let entities = await this.cacheManager.get<Comment[]>(cacheKey);
    if (!entities) {
      entities = await this.repository.find({ relations: ['parentComment', 'recipe', 'user'] });
      await this.cacheManager.set(cacheKey, entities, 300);
    }
    return entities;
  }

  async findById(id: number): Promise<Comment> {
    const cacheKey = `comment_${id}`;
    let entity = await this.cacheManager.get<Comment>(cacheKey);
    if (!entity) {
      entity = await this.repository.findOne({
        where: { id },
        relations: ['parentComment', 'recipe', 'user'],
      });
      await this.cacheManager.set(cacheKey, entity, 300);
    }
    return entity;
  }

  async update(id: number, input: UpdateCommentInput) {
    await this.repository.update(id, input);
    this.cacheManager.del(`comment_${id}`);
    return this.findById(id);
  }

  async remove(id: number) {
    const entity = await this.findById(id);
    await this.repository.delete(id);
    this.cacheManager.del(`comment_${id}`);
    return entity;
  }
}
