import { HttpClient } from './HttpClient';

/**
 * Auth HTTP Service
 * Handles all authentication-related HTTP requests
 */
class AuthHttpService {
  private httpClient: HttpClient;

  constructor() {
    this.httpClient = new HttpClient();
  }

  /**
   * Login user
   */
  async login(credentials: { email: string; password: string }) {
    return this.httpClient.post('/auth/login', credentials);
  }

  /**
   * Logout user
   */
  async logout() {
    return this.httpClient.post('/auth/logout');
  }

  /**
   * Get current authenticated user
   */
  async getCurrentUser() {
    return this.httpClient.get('/auth/me');
  }

  /**
   * Refresh access token
   */
  async refreshToken(refreshToken: string) {
    return this.httpClient.post('/auth/refresh', { refreshToken });
  }

  /**
   * Register new user
   */
  async register(data: { email: string; password: string; name: string }) {
    return this.httpClient.post('/auth/register', data);
  }

  /**
   * Request password reset
   */
  async requestPasswordReset(email: string) {
    return this.httpClient.post('/auth/forgot-password', { email });
  }

  /**
   * Reset password with token
   */
  async resetPassword(token: string, newPassword: string) {
    return this.httpClient.post('/auth/reset-password', { token, newPassword });
  }

  /**
   * Verify email with token
   */
  async verifyEmail(token: string) {
    return this.httpClient.post('/auth/verify-email', { token });
  }
}

// Export singleton instance
export const authHttpService = new AuthHttpService();
