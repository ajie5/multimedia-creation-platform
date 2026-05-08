import { Request } from 'express';

export interface AuthenticatedUser {
  userId: number;
  role: 'user' | 'admin';
}

export interface AuthenticatedRequest extends Request {
  user?: AuthenticatedUser;
}
