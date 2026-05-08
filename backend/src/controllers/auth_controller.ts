import { Request, Response } from 'express';
import { z } from 'zod';
import { login, logout, profile, refresh, register, siteOwnerProfile, updateProfile } from '../services/auth_service';
import { success } from '../utils/response';
import { AuthenticatedRequest } from '../types/express';

export const registerSchema = z.object({
  username: z.string().min(2).max(50),
  email: z.string().email().max(100),
  password: z.string().min(8).max(100)
});

export const loginSchema = z.object({
  email: z.string().transform((value) => value.trim().replace(/\s+/g, '')).pipe(z.string().email()),
  password: z.string().min(1)
});

export const refreshSchema = z.object({
  refreshToken: z.string().min(1)
});

export const updateProfileSchema = z.object({
  username: z.string().min(2).max(50),
  avatarUrl: z.string().max(255).optional().nullable(),
  bio: z.string().max(500).optional().nullable()
});

export async function registerController(req: Request, res: Response): Promise<void> {
  const user = await register(req.body.username, req.body.email, req.body.password);
  res.status(201).json(success({ id: user.id, username: user.username, email: user.email }, 'created', 201));
}

export async function loginController(req: Request, res: Response): Promise<void> {
  res.json(success(await login(req.body.email, req.body.password)));
}

export async function refreshController(req: Request, res: Response): Promise<void> {
  res.json(success(await refresh(req.body.refreshToken)));
}

export async function profileController(req: AuthenticatedRequest, res: Response): Promise<void> {
  res.json(success(await profile(req.user!.userId)));
}

export async function siteOwnerProfileController(_req: Request, res: Response): Promise<void> {
  res.json(success(await siteOwnerProfile()));
}

export const logoutSchema = z.object({
  refreshToken: z.string().optional()
});

export async function logoutController(req: AuthenticatedRequest, res: Response): Promise<void> {
  await logout(req.user!.userId, req.body.refreshToken);
  res.json(success(null, '已登出'));
}

export async function updateProfileController(req: AuthenticatedRequest, res: Response): Promise<void> {
  res.json(success(await updateProfile(req.user!.userId, req.body), '资料已更新'));
}
