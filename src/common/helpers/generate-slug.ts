import slugify from 'slugify';

export const generateSlug = (title: string): string =>
  slugify(title, {
    lower: true,
    locale: 'ru',
    strict: true,
    trim: true,
  });
