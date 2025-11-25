import { RecipeDraftsLoader } from '@loaders/recipe-drafts-loader';
import { Request, Response } from 'express';

export interface GqlContext {
  req: Request;
  res: Response;
  recipeDraftsLoader: RecipeDraftsLoader;
}
