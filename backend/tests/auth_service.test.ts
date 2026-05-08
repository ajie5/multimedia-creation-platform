import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { AppError } from '../src/utils/app_error';

const mockFindUserByEmail = jest.fn();
const mockCreateUser = jest.fn();
const mockFindUserById = jest.fn();
const mockFindUserByUsernameOrEmail = jest.fn();
const mockSaveRefreshToken = jest.fn();
const mockFindActiveRefreshToken = jest.fn();
const mockRevokeRefreshToken = jest.fn();
const mockRevokeAllUserTokens = jest.fn();

jest.mock('../src/repositories/user_repository', () => ({
  findUserByEmail: (...args: unknown[]) => mockFindUserByEmail(...args),
  createUser: (...args: unknown[]) => mockCreateUser(...args),
  findUserById: (...args: unknown[]) => mockFindUserById(...args),
  findUserByUsernameOrEmail: (...args: unknown[]) => mockFindUserByUsernameOrEmail(...args)
}));

jest.mock('../src/repositories/refresh_token_repository', () => ({
  saveRefreshToken: (...args: unknown[]) => mockSaveRefreshToken(...args),
  findActiveRefreshToken: (...args: unknown[]) => mockFindActiveRefreshToken(...args),
  revokeRefreshToken: (...args: unknown[]) => mockRevokeRefreshToken(...args),
  revokeAllUserTokens: (...args: unknown[]) => mockRevokeAllUserTokens(...args)
}));

import { login, register, refresh } from '../src/services/auth_service';

const mockUser = {
  id: 1,
  username: 'testuser',
  email: 'test@example.com',
  passwordHash: bcrypt.hashSync('Test123456', 10),
  avatarUrl: null,
  bio: null,
  role: 'user' as const,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
};

describe('Auth Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('register', () => {
    it('should register a new user', async () => {
      mockFindUserByUsernameOrEmail.mockResolvedValue(null);
      mockCreateUser.mockResolvedValue(mockUser);

      const result = await register('testuser', 'test@example.com', 'Test123456');
      expect(result).toHaveProperty('id', 1);
      expect(result.username).toBe('testuser');
    });

    it('should reject duplicate username or email', async () => {
      mockFindUserByUsernameOrEmail.mockResolvedValue(mockUser);

      await expect(register('testuser', 'test@example.com', 'Test123456'))
        .rejects.toThrow(AppError);
    });
  });

  describe('login', () => {
    it('should login with valid credentials', async () => {
      mockFindUserByEmail.mockResolvedValue(mockUser);
      mockSaveRefreshToken.mockResolvedValue(undefined);

      const result = await login('test@example.com', 'Test123456');
      expect(result).toHaveProperty('user');
      expect(result).toHaveProperty('tokens');
      expect(result.tokens.accessToken).toBeTruthy();

      const decoded = jwt.verify(result.tokens.accessToken, 'dev_jwt_secret');
      expect(decoded).toHaveProperty('userId', 1);
    });

    it('should reject wrong password', async () => {
      mockFindUserByEmail.mockResolvedValue(mockUser);

      await expect(login('test@example.com', 'WrongPassword'))
        .rejects.toThrow(AppError);
    });

    it('should reject non-existent email', async () => {
      mockFindUserByEmail.mockResolvedValue(null);

      await expect(login('nonexist@example.com', 'Test123456'))
        .rejects.toThrow(AppError);
    });
  });

  describe('refresh', () => {
    it('should rotate tokens', async () => {
      mockFindActiveRefreshToken.mockResolvedValue({ id: 1, userId: 1, tokenHash: 'hash', expiresAt: new Date(Date.now() + 86400000) });
      mockRevokeRefreshToken.mockResolvedValue(undefined);
      mockSaveRefreshToken.mockResolvedValue(undefined);

      const oldRefreshToken = jwt.sign({ userId: 1, role: 'user' }, 'dev_refresh_secret', { expiresIn: '7d' });
      const result = await refresh(oldRefreshToken);

      expect(result).toHaveProperty('accessToken');
      expect(result).toHaveProperty('refreshToken');
      expect(mockRevokeRefreshToken).toHaveBeenCalled();
    });

    it('should reject expired refresh token', async () => {
      const expiredToken = jwt.sign({ userId: 1, role: 'user' }, 'dev_refresh_secret', { expiresIn: '0s' });
      await expect(refresh(expiredToken)).rejects.toThrow();
    });
  });
});
