import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { AuthUser, ApiErrorResponse } from '@/types';

/**
 * Auth Context Interface
 * Manages authentication state across the application
 */
export interface AuthContextType {
  authenticatedUser: AuthUser | null;
  isLoading: boolean;
  error: string | null;
  setAuthenticatedUser: (user: AuthUser | null) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
}

/**
 * Create Auth Context with default undefined
 * Type assertion required; actual value provided by AuthProvider
 */
export const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * AuthProvider Component
 * 
 * Wraps the application and provides authentication state to all child components.
 * 
 * Features:
 * - Session persistence in localStorage
 * - Initial session validation on app load
 * - Centralized error state
 * - Type-safe context usage
 * 
 * @param children - React child components
 */
export interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [authenticatedUser, setAuthenticatedUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  /**
   * Initialize auth on component mount
   * Checks for existing session in localStorage
   */
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        setIsLoading(true);
        const storedUser = localStorage.getItem('authUser');
        
        if (storedUser) {
          const user = JSON.parse(storedUser) as AuthUser;
          setAuthenticatedUser(user);
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Session initialization failed';
        setError(errorMessage);
        localStorage.removeItem('authUser');
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  /**
   * Persist authenticated user to localStorage
   */
  useEffect(() => {
    if (authenticatedUser) {
      localStorage.setItem('authUser', JSON.stringify(authenticatedUser));
    } else {
      localStorage.removeItem('authUser');
    }
  }, [authenticatedUser]);

  const clearError = () => setError(null);

  const value: AuthContextType = {
    authenticatedUser,
    isLoading,
    error,
    setAuthenticatedUser,
    setError,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
