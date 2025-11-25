import { RecipeDraft } from '../entities/recipe-draft.entity';
import { RelatedDraftEntities } from './related-draft-entities';

export type RecipeDraftForm = RelatedDraftEntities &
  Pick<RecipeDraft, 'id' | 'userId' | 'title' | 'slug'>;
