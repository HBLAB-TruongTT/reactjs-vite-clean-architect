import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/presentation/hooks/useAuth';
import { LoginForm } from '@/presentation/components/LoginForm';

/**
 * Login Page
 * Handles user authentication
 */
export const LoginPage = () => {
  const { login, loading, error } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (credentials: { email: string; password: string }) => {
    try {
      await login(credentials);
      navigate('/dashboard');
    } catch (err) {
      console.error('Login failed:', err);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background to-muted p-4">
      <LoginForm onLogin={handleLogin} loading={loading} error={error} />
    </div>
  );
};
