import { ObjectType } from '@nestjs/graphql';
import { Recipe } from '../entities/recipe.entity';
import { MetaData } from '@common/classes/meta';
import { createPageType } from '@common/helpers/create-page-type';

@ObjectType()
export class RecipePage extends createPageType(Recipe) {}
