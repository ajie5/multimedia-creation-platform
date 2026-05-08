import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import { env } from './config/env';
import { errorMiddleware } from './middlewares/error_middleware';
import { routes } from './routes';
import { success } from './utils/response';

export const app = express();

const allowedDevOrigins = [
  /^http:\/\/localhost:\d+$/,
  /^http:\/\/127\.0\.0\.1:\d+$/,
  /^http:\/\/192\.168\.\d+\.\d+:\d+$/
];

app.use(helmet());
app.use(cors({
  origin(origin, callback) {
    if (!origin || origin === env.corsOrigin || allowedDevOrigins.some((pattern) => pattern.test(origin))) {
      callback(null, true);
      return;
    }

    callback(null, false);
  }
}));
app.use(express.json({ limit: '2mb' }));
app.use(morgan(env.nodeEnv === 'production' ? 'combined' : 'dev'));

app.get('/health', (_req, res) => {
  res.json(success({ status: 'ok' }));
});

app.use('/api/v1', routes);
app.use(errorMiddleware);
