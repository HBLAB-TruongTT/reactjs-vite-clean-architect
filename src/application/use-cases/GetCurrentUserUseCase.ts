import type { IAuthRepository } from '@/domain/repositories/IAuthRepository';
import type { UserDTO } from '../dtos/AuthDTO';

/**
 * Use Case: Get Current User
 * Retrieves the currently authenticated user
 */
export class GetCurrentUserUseCase {
  private authRepository: IAuthRepository;

  constructor(authRepository: IAuthRepository) {
    this.authRepository = authRepository;
  }

  execute(): UserDTO | null {
    const user = this.authRepository.getCurrentUser();

    if (!user) {
      return null;
    }

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    };
  }
}
