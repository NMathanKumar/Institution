import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import AppRoutes from '@/routes/AppRoutes';

/**
 * Main Application Component
 * 
 * Root component that wraps the entire application with:
 * - Router for page navigation
 * - AuthProvider for authentication state management
 * - Route definitions
 */
export const App: React.FC = () => {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
};

export default App;
