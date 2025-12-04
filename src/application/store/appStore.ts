// Re-export all store modules
export * from './slices/authStore';

// Aggregate all states for convenience
import type { AuthState } from './slices/authStore';
import { getAuthState } from './slices/authStore';
export interface AppState {
  auth: AuthState;
}

// Convenience function to get all app state at once
export const getAppState = (): AppState => ({
  auth: getAuthState(),
});
