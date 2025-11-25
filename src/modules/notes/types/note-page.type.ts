import { ObjectType } from '@nestjs/graphql';
import { MetaData } from '@common/classes/meta';
import { createPageType } from '@common/helpers/create-page-type';
import { Note } from '../entities/note.entity';

@ObjectType()
export class NotePage extends createPageType(Note) {}
