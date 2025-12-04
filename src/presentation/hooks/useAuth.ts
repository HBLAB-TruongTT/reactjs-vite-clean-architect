import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { LoginUseCase } from '@/application/use-cases/LoginUseCase';
import { LogoutUseCase } from '@/application/use-cases/LogoutUseCase';
import { GetCurrentUserUseCase } from '@/application/use-cases/GetCurrentUserUseCase';
import { ApiAuthRepository } from '@/infrastructure/repositories/ApiAuthRepository';
import { authActions, useAuthStore } from '@/application/store/slices/authStore';
import { User } from '@/domain/entities/User';
import type { LoginRequestDTO } from '@/application/dtos/AuthDTO';

const authRepository = new ApiAuthRepository();

/**
 * Query Keys
 */
export const authKeys = {
  currentUser: ['auth', 'currentUser'] as const,
};

/**
 * Hook: useCurrentUser
 * Fetches the current authenticated user
 */
export const useCurrentUser = () => {
  return useQuery({
    queryKey: authKeys.currentUser,
    queryFn: async () => {
      const getCurrentUserUseCase = new GetCurrentUserUseCase(authRepository);
      const currentUser = getCurrentUserUseCase.execute();

      if (currentUser) {
        const user = new User(
          currentUser.id,
          currentUser.email,
          currentUser.name,
          currentUser.role
        );
        authActions.setUser(user);
        return user;
      }
      return null;
    },
    staleTime: Infinity, // User data doesn't become stale until logout
  });
};

/**
 * Hook: useLogin
 * Handles user login mutation
 */
export const useLogin = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (credentials: LoginRequestDTO) => {
      const loginUseCase = new LoginUseCase(authRepository);
      return await loginUseCase.execute(credentials);
    },
    onSuccess: (response) => {
      const user = new User(
        response.user.id,
        response.user.email,
        response.user.name,
        response.user.role
      );
      authActions.setUser(user);
      queryClient.setQueryData(authKeys.currentUser, user);
    },
    onError: (error) => {
      console.error('Login failed:', error);
    },
  });
};

/**
 * Hook: useLogout
 * Handles user logout mutation
 */
export const useLogout = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const logoutUseCase = new LogoutUseCase(authRepository);
      await logoutUseCase.execute();
    },
    onSuccess: () => {
      authActions.logout();
      queryClient.setQueryData(authKeys.currentUser, null);
      queryClient.clear(); // Clear all queries on logout
    },
    onError: (error) => {
      console.error('Logout failed:', error);
    },
  });
};

/**
 * Hook: useAuth
 * Main authentication hook that combines store state with React Query
 * Provides a unified interface for authentication
 */
export const useAuth = () => {
  const authState = useAuthStore();
  const login = useLogin();
  const logout = useLogout();
  const { data: currentUser, isLoading: isLoadingUser } = useCurrentUser();

  return {
    user: authState.user || currentUser,
    loading: login.isPending || logout.isPending || isLoadingUser,
    error: login.error?.message || logout.error?.message || null,
    login: (credentials: LoginRequestDTO) => login.mutateAsync(credentials),
    logout: () => logout.mutateAsync(),
    isAuthenticated: authState.isAuthenticated,
  };
};
