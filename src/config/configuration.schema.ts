import { z, ZodEffects, ZodNumber } from 'zod';

const nonEmptyString = (): z.ZodString => z.string().min(1);
const numericString = (): ZodEffects<ZodNumber, number, unknown> =>
  z.preprocess(Number, z.number());

const DEFAULT_PORT = 4000;

const DEFAULT_REDIS_PORT = 6379;
const DEFAULT_POSTGRES_PORT = 5462;
const DEFAULT_REDIS_CACHE_TTL = 60;

export const envSchema = z.object({
  FRONTEND_URL: nonEmptyString(),
  BACKEND_URL: nonEmptyString(),
  PORT: numericString().default(DEFAULT_PORT),

  MAIL_HOST: nonEmptyString(),
  MAIL_PORT: numericString(),
  MAIL_USER: nonEmptyString(),
  MAIL_PASSWORD: nonEmptyString(),
  MAIL_FROM: nonEmptyString(),

  FILES_PATH: nonEmptyString(),
  FILES_PREFIX: nonEmptyString(),

  JWT_SECRET: nonEmptyString(),
  JWT_ACCESS_EXP_TIME: nonEmptyString().default('15m'),
  JWT_REFRESH_EXP_TIME: nonEmptyString().default('7d'),
  JWT_VERIFICATION_EXP_TIME: nonEmptyString().default('1h'),

  GRAPHQL_PLAYGROUND: z
    .string()
    .default('true')
    .transform((val) => val === 'true'),

  REDIS_HOST: nonEmptyString().default('redis'),
  REDIS_PORT: numericString().default(DEFAULT_REDIS_PORT),
  REDIS_CACHE_TTL: numericString().default(DEFAULT_REDIS_CACHE_TTL),

  POSTGRES_HOST: nonEmptyString().default('db'),
  POSTGRES_PORT: numericString().default(DEFAULT_POSTGRES_PORT),
  POSTGRES_USER: nonEmptyString().default('user'),
  POSTGRES_PASSWORD: nonEmptyString().default('admin'),
  POSTGRES_DB: nonEmptyString().default('app_db'),
});
