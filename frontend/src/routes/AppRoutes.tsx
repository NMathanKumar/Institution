import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

// Pages - Auth
import SignIn from '@/components/auth/SignIn/SignIn';

// Pages - Protected (to be created)
// import Dashboard from '@/pages/Dashboard/Dashboard';
// import Settings from '@/pages/Settings/Settings';
// import Results from '@/pages/Results/Results';

// Layouts
import AppShell from '@/layouts/AppShell';

/**
 * Protected Route Component
 * 
 * Guards routes that require authentication.
 * Redirects to /signin if user is not authenticated.
 */
interface ProtectedRouteProps {
  element: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ element }) => {
  const { authenticatedUser, isLoading } = useAuth();

  if (isLoading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  if (!authenticatedUser) {
    return <Navigate to="/signin" replace />;
  }

  return <AppShell>{element}</AppShell>;
};

/**
 * Public Route Component
 * 
 * Redirects authenticated users to dashboard
 */
interface PublicRouteProps {
  element: React.ReactNode;
}

const PublicRoute: React.FC<PublicRouteProps> = ({ element }) => {
  const { authenticatedUser, isLoading } = useAuth();

  if (isLoading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  if (authenticatedUser) {
    return <Navigate to="/dashboard" replace />;
  }

  return element;
};

/**
 * App Routes
 * 
 * Defines all application routes with authentication guards.
 * Public routes for authentication (signin, signup, etc.)
 * Protected routes for authenticated users (dashboard, results, etc.)
 */
export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/signin" element={<PublicRoute element={<SignIn />} />} />
      
      {/* Protected Routes */}
      {/* 
      <Route path="/dashboard" element={<ProtectedRoute element={<Dashboard />} />} />
      <Route path="/settings" element={<ProtectedRoute element={<Settings />} />} />
      <Route path="/results" element={<ProtectedRoute element={<Results />} />} />
      */}

      {/* Fallback Routes */}
      <Route path="/" element={<Navigate to="/signin" replace />} />
      <Route path="*" element={<Navigate to="/signin" replace />} />
    </Routes>
  );
};

export default AppRoutes;
