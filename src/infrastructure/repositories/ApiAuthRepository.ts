import type { IAuthRepository } from '@/domain/repositories/IAuthRepository';
import { User } from '@/domain/entities/User';
import { authHttpService } from '../http/authHttpService';
import { LocalStorageService } from '../services/LocalStorageService';

/**
 * API Authentication Repository
 * Real implementation using HTTP client
 */
export class ApiAuthRepository implements IAuthRepository {
  private storageService: LocalStorageService;
  private readonly STORAGE_KEY_USER = 'auth_user';

  constructor() {
    this.storageService = new LocalStorageService();
  }

  async login(
    email: string,
    password: string
  ): Promise<{ user: User; token: string; refreshToken?: string }> {
    try {
      const response = await authHttpService.login({ email, password });

      // Assuming API response structure: { user: {...}, token: string, refreshToken?: string }
      const {
        user: userData,
        token,
        refreshToken,
      } = response as {
        user: { id: string; email: string; name: string; role: string };
        token: string;
        refreshToken?: string;
      };

      // Create user entity
      const user = new User(userData.id, userData.email, userData.name, userData.role);

      // Store user data locally
      this.storageService.set(this.STORAGE_KEY_USER, {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      });

      // Store tokens (handled by HttpClient interceptor, but backup here)
      this.storageService.set('auth_token', token);
      if (refreshToken) {
        this.storageService.set('refresh_token', refreshToken);
      }

      return { user, token, refreshToken };
    } catch (error) {
      // Handle specific API errors
      if (error instanceof Error) {
        throw new Error(error.message || 'Login failed');
      }
      throw new Error('An unexpected error occurred during login');
    }
  }

  async logout(): Promise<void> {
    try {
      await authHttpService.logout();
    } catch (error) {
      console.error('Logout API call failed:', error);
      // Continue with local cleanup even if API call fails
    } finally {
      // Clear local storage
      this.storageService.remove(this.STORAGE_KEY_USER);
      this.storageService.remove('auth_token');
      this.storageService.remove('refresh_token');
    }
  }

  getCurrentUser(): User | null {
    const userData = this.storageService.get<{
      id: string;
      email: string;
      name: string;
      role: string;
    }>(this.STORAGE_KEY_USER);

    if (!userData) {
      return null;
    }

    return new User(userData.id, userData.email, userData.name, userData.role);
  }

  getToken(): string | null {
    return this.storageService.get<string>('auth_token');
  }

  async refreshToken(refreshToken: string): Promise<{ token: string; refreshToken?: string }> {
    try {
      const response = await authHttpService.refreshToken(refreshToken);

      const { token, refreshToken: newRefreshToken } = response as {
        token: string;
        refreshToken?: string;
      };

      // Store new tokens
      this.storageService.set('auth_token', token);
      if (newRefreshToken) {
        this.storageService.set('refresh_token', newRefreshToken);
      }

      return { token, refreshToken: newRefreshToken };
    } catch (_error) {
      // Clear tokens on refresh failure
      this.storageService.remove('auth_token');
      this.storageService.remove('refresh_token');
      throw new Error('Token refresh failed');
    }
  }
}
