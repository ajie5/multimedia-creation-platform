import dotenv from 'dotenv';

dotenv.config({ path: process.env.NODE_ENV === 'production' ? '.env.production' : '.env.development' });

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT ?? 5000),
  databaseUrl: process.env.DATABASE_URL ?? 'mysql://root:password@localhost:3306/multimedia_platform',
  jwtSecret: process.env.JWT_SECRET ?? 'dev_jwt_secret',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '15m',
  refreshTokenSecret: process.env.REFRESH_TOKEN_SECRET ?? 'dev_refresh_secret',
  refreshTokenExpiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN ?? '7d',
  siteOwnerEmail: process.env.SITE_OWNER_EMAIL ?? '1759277918@qq.com',
  uploadDir: process.env.UPLOAD_DIR ?? 'uploads',
  corsOrigin: process.env.CORS_ORIGIN ?? 'http://localhost:3000',
  oss: {
    region: process.env.OSS_REGION ?? '',
    accessKeyId: process.env.OSS_ACCESS_KEY_ID ?? '',
    accessKeySecret: process.env.OSS_ACCESS_KEY_SECRET ?? '',
    bucket: process.env.OSS_BUCKET ?? '',
    endpoint: process.env.OSS_ENDPOINT ?? ''
  }
};
