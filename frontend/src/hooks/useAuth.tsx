import { useContext } from 'react';
import { AuthContext, AuthContextType } from '@/context/AuthContext';

/**
 * useAuth Hook
 * 
 * Custom hook to access authentication state and methods from AuthContext.
 * Must be used within an AuthProvider.
 * 
 * @returns {AuthContextType} Authentication context value with:
 *   - authenticatedUser: Current authenticated user or null
 *   - isLoading: Loading state during auth operations
 *   - error: Error message if authentication failed
 *   - setAuthenticatedUser: Update authenticated user
 *   - setError: Set error state
 *   - clearError: Clear error state
 * 
 * @throws {Error} If used outside of AuthProvider
 * 
 * @example
 * const { authenticatedUser, isLoading, error, setAuthenticatedUser } = useAuth();
 */
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  
  return context;
};

export default useAuth;
