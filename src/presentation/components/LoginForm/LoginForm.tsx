import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, type LoginFormData } from '@/shared/schemas/formSchemas';
import type { LoginRequestDTO } from '@/application/dtos/AuthDTO';
import { Button } from '@/presentation/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/presentation/components/ui/card';
import { Input } from '@/presentation/components/ui/input';
import { Label } from '@/presentation/components/ui/label';

interface LoginFormProps {
  onLogin: (credentials: LoginRequestDTO) => Promise<unknown>;
  loading: boolean;
  error: string | null;
}

/**
 * Login Form Component
 * Handles user login input with validation
 */
export const LoginForm = ({ onLogin, loading, error }: LoginFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: "onChange"
  });

  const onSubmit = handleSubmit(async (data: LoginFormData) => {
    await onLogin(data);
  });

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold">Welcome Back</CardTitle>
        <CardDescription>Sign in to your account to continue</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              {...register('email')}
              placeholder="you@example.com"
              disabled={loading}
              autoComplete="email"
              className={errors.email ? 'border-destructive' : ''}
            />
            {errors.email && (
              <p className="text-sm text-destructive">{errors.email.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              {...register('password')}
              placeholder="••••••••"
              disabled={loading}
              autoComplete="current-password"
              className={errors.password ? 'border-destructive' : ''}
            />
            {errors.password && (
              <p className="text-sm text-destructive">{errors.password.message}</p>
            )}
          </div>

          {error && (
            <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </div>
          )}

          <Button type="submit" disabled={loading} className="w-full">
            {loading ? 'Signing in...' : 'Sign In'}
          </Button>
        </form>

        <div className="mt-6 space-y-2 rounded-md bg-muted p-4">
          <p className="text-sm font-semibold text-muted-foreground">Demo Credentials:</p>
          <div className="space-y-1 text-sm">
            <p><span className="font-medium">Admin:</span> admin@example.com / admin123</p>
            <p><span className="font-medium">User:</span> user@example.com / user123</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
