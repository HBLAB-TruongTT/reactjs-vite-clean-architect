import type { UserDTO } from '@/application/dtos/AuthDTO';
import { Button } from '@/presentation/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/presentation/components/ui/card';

interface DashboardProps {
  user: UserDTO;
  onLogout: () => void;
}

/**
 * Dashboard Component
 * Displays user information after successful login
 */
export const Dashboard = ({ user, onLogout }: DashboardProps) => {
  return (
    <div className="w-full max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome, {user.name}! 👋</h1>
          <p className="text-muted-foreground">Manage your account and view your information</p>
        </div>
        <Button onClick={onLogout} variant="outline">
          Logout
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>User ID</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{user.id}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Email</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-medium truncate">{user.email}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Name</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-medium">{user.name}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Role</CardDescription>
          </CardHeader>
          <CardContent>
            <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
              {user.role}
            </span>
          </CardContent>
        </Card>
      </div>

      <Card className="border-green-500/50 bg-green-500/5">
        <CardContent className="pt-6">
          <div className="flex items-center gap-2">
            <span className="text-2xl">✅</span>
            <p className="text-lg font-medium text-green-700 dark:text-green-400">
              You have successfully logged in!
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Authentication Details</CardTitle>
          <CardDescription>
            Information about your current session
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>Your session is stored securely in the browser's local storage.</p>
          <p>
            The authentication token has been generated and will be used for subsequent API
            requests.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};
