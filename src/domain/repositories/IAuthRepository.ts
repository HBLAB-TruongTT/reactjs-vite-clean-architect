import type { User } from '../entities/User';

/**
 * Repository Interface: Authentication Repository
 * Defines contract for authentication operations
 */
export interface IAuthRepository {
  login(
    email: string,
    password: string
  ): Promise<{ user: User; token: string; refreshToken?: string }>;
  logout(): Promise<void>;
  getCurrentUser(): User | null;
  getToken(): string | null;
  refreshToken?(refreshToken: string): Promise<{ token: string; refreshToken?: string }>;
}
