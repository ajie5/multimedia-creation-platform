import jwt, { SignOptions } from 'jsonwebtoken';
import { env } from '../config/env';
import { AuthenticatedUser } from '../types/express';

export function signAccessToken(payload: AuthenticatedUser): string {
  const options: SignOptions = { expiresIn: env.jwtExpiresIn as SignOptions['expiresIn'] };
  return jwt.sign(payload, env.jwtSecret, options);
}

export function signRefreshToken(payload: AuthenticatedUser): string {
  const options: SignOptions = { expiresIn: env.refreshTokenExpiresIn as SignOptions['expiresIn'] };
  return jwt.sign(payload, env.refreshTokenSecret, options);
}

export function verifyAccessToken(token: string): AuthenticatedUser {
  return jwt.verify(token, env.jwtSecret) as AuthenticatedUser;
}

export function verifyRefreshToken(token: string): AuthenticatedUser {
  return jwt.verify(token, env.refreshTokenSecret) as AuthenticatedUser;
}
