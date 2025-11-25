export type AppConfig = {
  frontend_url: string;
  backend_url: string;
  port: number;
  gql_playground: string;
  mail: Partial<MailConfig>;
  files: Partial<FilesConfig>;
  postgres: Partial<PostgresConfig>;
  redis: Partial<RedisConfig>;
  jwt: Partial<JWTConfig>;
};

export type MailConfig = {
  host: string;
  port: number;
  user: string;
  password: string;
  from: string;
};

export type FilesConfig = {
  path: string;
  prefix: string;
};

export type PostgresConfig = {
  db_name: string;
  host: string;
  password: string;
  port: number;
  user: string;
};

export type RedisConfig = { host: string; port: number; cache_ttl: number };

export type JWTConfig = {
  secret: string;
  access_token_exp_time: string;
  refresh_token_exp_time: string;
  verification_token_exp_time: string;
};

export const configuration = (): AppConfig => ({
  frontend_url: process.env.FRONTEND_URL,
  backend_url: process.env.BACKEND_URL,
  port: Number(process.env.PORT),
  gql_playground: process.env.GRAPHQL_PLAYGROUND,
  mail: {
    host: process.env.MAIL_HOST,
    port: Number(process.env.MAIL_PORT),
    user: process.env.MAIL_USER,
    password: process.env.MAIL_PASSWORD,
    from: process.env.MAIL_FROM,
  },
  files: {
    path: process.env.FILES_PATH,
    prefix: process.env.FILES_PREFIX,
  },
  redis: {
    host: process.env.REDIS_HOST,
    port: Number(process.env.REDIS_PORT),
    cache_ttl: Number(process.env.REDIS_CACHE_TTL),
  },
  jwt: {
    secret: process.env.JWT_SECRET,
    access_token_exp_time: process.env.JWT_ACCESS_EXP_TIME,
    refresh_token_exp_time: process.env.JWT_REFRESH_EXP_TIME,
    verification_token_exp_time: process.env.JWT_VERIFICATION_EXP_TIME,
  },
  postgres: {
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    db_name: process.env.POSTGRES_DB,
  },
});
