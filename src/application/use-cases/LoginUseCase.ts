import type { IAuthRepository } from '@/domain/repositories/IAuthRepository';
import type { LoginRequestDTO, AuthResponseDTO } from '../dtos/AuthDTO';

/**
 * Use Case: Login
 * Handles user login authentication
 */
export class LoginUseCase {
  private authRepository: IAuthRepository;

  constructor(authRepository: IAuthRepository) {
    this.authRepository = authRepository;
  }

  async execute(credentials: LoginRequestDTO): Promise<AuthResponseDTO> {
    // Validate credentials
    if (!credentials.email || !credentials.password) {
      throw new Error('Email and password are required');
    }

    if (!this.isValidEmail(credentials.email)) {
      throw new Error('Invalid email format');
    }

    // Authenticate user
    const result = await this.authRepository.login(credentials.email, credentials.password);

    return {
      user: {
        id: result.user.id,
        email: result.user.email,
        name: result.user.name,
        role: result.user.role,
      },
      token: result.token,
      refreshToken: result.refreshToken,
    };
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}
