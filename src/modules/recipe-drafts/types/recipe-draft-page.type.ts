import { ObjectType } from '@nestjs/graphql';
import { MetaData } from '@common/classes/meta';
import { createPageType } from '@common/helpers/create-page-type';
import { RecipeDraft } from '../entities/recipe-draft.entity';
import { RecipeDraftPreview } from './recipe-draft-preview';

@ObjectType()
export class RecipeDraftPreviewPage extends createPageType(RecipeDraftPreview) {}
