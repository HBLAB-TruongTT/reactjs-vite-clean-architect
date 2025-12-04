/**
 * Data Transfer Object: Login Request
 */
export interface LoginRequestDTO {
  email: string;
  password: string;
}

/**
 * Data Transfer Object: Auth Response
 */
export interface AuthResponseDTO {
  user: {
    id: string;
    email: string;
    name: string;
    role: string;
  };
  token: string;
  refreshToken?: string;
}

/**
 * Data Transfer Object: User DTO
 */
export interface UserDTO {
  id: string;
  email: string;
  name: string;
  role: string;
}
