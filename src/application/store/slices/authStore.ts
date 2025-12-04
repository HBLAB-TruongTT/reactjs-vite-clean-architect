import { createStore } from '@/application/store/createStore';
import type { User } from '@/domain/entities/User';

// Auth State Interface
export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

// Initial State
const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
};

// Create Store
const store = createStore(initialState);

// Auth Actions
export const authActions = {
  setUser: (user: AuthState['user']) => {
    store.setState(() => ({
      user,
      isAuthenticated: !!user,
    }));
  },

  logout: () => {
    store.setState(() => ({
      user: null,
      isAuthenticated: false,
    }));
  },
};

// Export hook and getState
export const useAuthStore = store.useStore;
export const getAuthState = store.getState;
