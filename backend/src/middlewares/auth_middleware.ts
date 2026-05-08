import { NextFunction, Response } from 'express';
import { AppError } from '../utils/app_error';
import { verifyAccessToken } from '../utils/jwt';
import { AuthenticatedRequest } from '../types/express';
import { findUserByEmail } from '../repositories/user_repository';
import { env } from '../config/env';

export function authMiddleware(req: AuthenticatedRequest, _res: Response, next: NextFunction): void {
  const authorization = req.headers.authorization;

  if (!authorization?.startsWith('Bearer ')) {
    return next(new AppError(401, 401, '未授权'));
  }

  try {
    req.user = verifyAccessToken(authorization.slice('Bearer '.length));
    return next();
  } catch (_error) {
    return next(new AppError(401, 401, '未授权'));
  }
}

export async function ownerOnlyMiddleware(req: AuthenticatedRequest, _res: Response, next: NextFunction): Promise<void> {
  if (!req.user) {
    return next(new AppError(401, 401, '未授权'));
  }

  try {
    const owner = await findUserByEmail(env.siteOwnerEmail);

    if (!owner || owner.id !== req.user.userId) {
      return next(new AppError(403, 403, '只有博主可以发布内容'));
    }

    return next();
  } catch (error) {
    return next(error);
  }
}
