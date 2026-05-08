import { ErrorRequestHandler } from 'express';
import { ZodError } from 'zod';
import { AppError } from '../utils/app_error';
import { success } from '../utils/response';
import { env } from '../config/env';

export const errorMiddleware: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof AppError) {
    res.status(error.statusCode).json(success({}, error.message, error.code));
    return;
  }

  if (error instanceof ZodError) {
    res.status(400).json(success({ issues: error.issues }, '请求参数错误', 400));
    return;
  }

  const data = env.nodeEnv === 'production' ? {} : { stack: error.stack };
  res.status(500).json(success(data, '服务器内部错误', 500));
};
