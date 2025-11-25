import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { RecipeDraft } from './entities/recipe-draft.entity';
import { RecipeDraftsResolver } from './recipe-drafts.resolver';
import { RecipeDraftsService } from './recipe-drafts.service';

@Module({
  imports: [TypeOrmModule.forFeature([RecipeDraft])],
  providers: [RecipeDraftsResolver, RecipeDraftsService],
  exports: [RecipeDraftsService],
})
export class RecipeDraftsModule {}
