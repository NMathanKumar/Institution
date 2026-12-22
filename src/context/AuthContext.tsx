import React, { createContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { isCognitoConfigured } from '@/config/awsConfig';
import { authGetCurrentUser, authSignIn, authSignOut } from '@/services/auth/authService';
import { AuthUser } from '@/types';

export interface SignInCredentials {
  email: string;
  password: string;
}

/**
 * Auth Context Interface
 * Manages in-memory authentication state across the application without
 * storing credentials or fake session tokens in browser storage.
 */
export interface AuthContextType {
  authenticatedUser: AuthUser | null;
  isLoading: boolean;
  error: string | null;
  setAuthenticatedUser: (user: AuthUser | null) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
  signIn: (credentials: SignInCredentials) => Promise<void>;
  signOut: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export interface AuthProviderProps {
  children: ReactNode;
  onAuthenticate?: (credentials: SignInCredentials) => Promise<AuthUser>;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children, onAuthenticate }) => {
  const [authenticatedUser, setAuthenticatedUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(() => !onAuthenticate && isCognitoConfigured());
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (onAuthenticate || !isCognitoConfigured()) {
      return;
    }

    let cancelled = false;

    const restoreSession = async () => {
      try {
        const currentUser = await authGetCurrentUser();
        if (!cancelled) {
          setAuthenticatedUser(currentUser);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    void restoreSession();

    return () => {
      cancelled = true;
    };
  }, [onAuthenticate]);

  const clearError = useCallback(() => setError(null), []);

  const signIn = useCallback(
    async (credentials: SignInCredentials) => {
      setIsLoading(true);
      setError(null);

      try {
        const user = onAuthenticate
          ? await onAuthenticate(credentials)
          : await authSignIn(credentials.email, credentials.password);
        setAuthenticatedUser(user);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Unable to sign in. Please check your credentials.';
        setError(message);
        throw new Error(message);
      } finally {
        setIsLoading(false);
      }
    },
    [onAuthenticate]
  );

  const signOut = useCallback(async () => {
    try {
      if (!onAuthenticate && isCognitoConfigured()) {
        await authSignOut();
      }
    } finally {
      setAuthenticatedUser(null);
      setError(null);
    }
  }, [onAuthenticate]);

  const value: AuthContextType = {
    authenticatedUser,
    isLoading,
    error,
    setAuthenticatedUser,
    setError,
    clearError,
    signIn,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
