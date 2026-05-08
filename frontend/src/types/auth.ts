export interface User {
  id: number;
  username: string;
  email: string;
  avatarUrl?: string | null;
  bio?: string | null;
  role?: 'user' | 'admin';
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  tokenType: 'Bearer';
  expiresIn: number;
}

export interface AuthResponse {
  user: User;
  tokens: AuthTokens;
}
