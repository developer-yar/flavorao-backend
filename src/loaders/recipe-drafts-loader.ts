import DataLoader from 'dataloader';
import { Injectable, Scope } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { RecipeDraft } from '@modules/recipe-drafts/entities/recipe-draft.entity';

@Injectable({ scope: Scope.REQUEST })
export class RecipeDraftsLoader {
  private readonly loader: DataLoader<number, RecipeDraft[]>;

  constructor(
    @InjectRepository(RecipeDraft)
    private readonly repo: Repository<RecipeDraft>,
  ) {
    this.loader = new DataLoader(async (userIds: number[]) => {
      const drafts = await this.repo.find({
        where: { userId: In(userIds) },
      });

      return userIds.map((id) => drafts.filter((d) => d.userId === id));
    });
  }

  load(userId: number) {
    return this.loader.load(userId);
  }
}
