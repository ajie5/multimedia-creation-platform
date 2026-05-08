import crypto from 'crypto';
import { AppError } from '../utils/app_error';
import { env } from '../config/env';
import { hashPassword, verifyPassword } from '../utils/password';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../utils/jwt';
import { createUser, findUserByEmail, findUserById, findUserByUsernameOrEmail, updateUserProfile } from '../repositories/user_repository';
import { findActiveRefreshToken, revokeAllUserTokens, revokeRefreshToken, saveRefreshToken } from '../repositories/refresh_token_repository';

function hashToken(token: string): string {
  return crypto.createHash('sha256').update(token).digest('hex');
}

function refreshExpiry(): Date {
  return new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
}

export async function register(username: string, email: string, password: string) {
  const exists = await findUserByUsernameOrEmail(username, email);

  if (exists) {
    throw new AppError(409, 1001, '用户名或邮箱已存在');
  }

  return createUser(username, email, await hashPassword(password));
}

export async function login(email: string, password: string) {
  const normalizedEmail = email.trim().replace(/\s+/g, '');
  const normalizedPassword = password.trim();
  const user = await findUserByEmail(normalizedEmail);

  if (!user || !(await verifyPassword(normalizedPassword, user.passwordHash))) {
    throw new AppError(401, 1002, '密码错误');
  }

  const payload = { userId: user.id, role: user.role };
  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);
  await saveRefreshToken(user.id, hashToken(refreshToken), refreshExpiry());

  const { passwordHash: _passwordHash, ...safeUser } = user;

  return {
    user: safeUser,
    tokens: {
      accessToken,
      refreshToken,
      tokenType: 'Bearer' as const,
      expiresIn: 900
    }
  };
}

export async function refresh(refreshToken: string) {
  const payload = verifyRefreshToken(refreshToken);
  const tokenHash = hashToken(refreshToken);
  const token = await findActiveRefreshToken(payload.userId, tokenHash);

  if (!token) {
    throw new AppError(401, 401, '未授权');
  }

  await revokeRefreshToken(payload.userId, tokenHash);

  const newRefreshToken = signRefreshToken({ userId: payload.userId, role: payload.role });
  await saveRefreshToken(payload.userId, hashToken(newRefreshToken), refreshExpiry());

  return {
    accessToken: signAccessToken({ userId: payload.userId, role: payload.role }),
    refreshToken: newRefreshToken,
    expiresIn: 900
  };
}

export async function logout(userId: number, refreshToken?: string) {
  if (refreshToken) {
    await revokeRefreshToken(userId, hashToken(refreshToken));
  } else {
    await revokeAllUserTokens(userId);
  }
}

export async function profile(userId: number) {
  const user = await findUserById(userId);

  if (!user) {
    throw new AppError(404, 1006, '用户不存在');
  }

  return user;
}

export async function siteOwnerProfile() {
  const user = await findUserByEmail(env.siteOwnerEmail);

  if (!user) {
    throw new AppError(404, 1006, '站点主人不存在');
  }

  const { passwordHash: _passwordHash, ...safeUser } = user;
  return safeUser;
}

export async function updateProfile(userId: number, input: { username: string; avatarUrl?: string | null; bio?: string | null }) {
  const user = await updateUserProfile(userId, input);

  if (!user) {
    throw new AppError(404, 1006, '用户不存在');
  }

  return user;
}
