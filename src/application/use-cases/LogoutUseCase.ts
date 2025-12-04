import type { IAuthRepository } from '@/domain/repositories/IAuthRepository';

/**
 * Use Case: Logout
 * Handles user logout
 */
export class LogoutUseCase {
  private authRepository: IAuthRepository;

  constructor(authRepository: IAuthRepository) {
    this.authRepository = authRepository;
  }

  async execute(): Promise<void> {
    await this.authRepository.logout();
  }
}
