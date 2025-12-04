import { Navigate } from 'react-router-dom';

/**
 * Home Page
 * Landing page that redirects to dashboard
 * Auth check is handled at route level by ProtectedRoute
 */
export const HomePage = () => {
  return <Navigate to="/dashboard" replace />;
};
