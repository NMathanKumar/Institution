import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Input } from '@/components/common';
import { useAuth } from '@/hooks/useAuth';
import { AuthUser } from '@/types';

/**
 * SignIn Component
 * 
 * Institution Portal login page.
 * Allows institution admins and staff to sign in with email/password.
 * 
 * Features:
 * - Email & password input fields
 * - Form validation
 * - Loading state during submission
 * - Error handling and display
 * - Sign Up and Forgot Password links
 * - Responsive design for desktop/mobile
 * 
 * Flow:
 * 1. User enters email and password
 * 2. Click "Sign In" button
 * 3. Credentials validated
 * 4. On success: User authenticated and redirected to /dashboard
 * 5. On error: Error message displayed, user can retry
 */
export const SignIn: React.FC = () => {
  const navigate = useNavigate();
  const { setAuthenticatedUser, setError } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setLocalError] = useState('');

  /**
   * Handle form submission
   * 
   * TODO: Integrate with AWS Amplify authService.signIn()
   * Currently demonstrates flow with mock authentication
   */
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLocalError('');

    // Validation
    if (!email || !password) {
      setLocalError('Email and password are required');
      return;
    }

    setIsLoading(true);

    try {
      // TODO: Replace with actual authService.signIn(email, password)
      // For now, demonstrate the flow with mock data
      const mockUser: AuthUser = {
        username: email.split('@')[0],
        email,
        attributes: {
          'email_verified': 'true',
        },
      };

      setAuthenticatedUser(mockUser);
      navigate('/dashboard');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Sign in failed. Please try again.';
      setLocalError(errorMessage);
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-surface-brand to-surface flex items-center justify-center px-4">
      <div className="w-full max-w-md space-y-8">
        {/* Logo & Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-text-primary mb-2">IDP Institution Portal</h1>
          <p className="text-text-secondary">Sign in to manage tests and results</p>
        </div>

        {/* Sign In Card */}
        <div className="bg-surface rounded-lg shadow-md p-8 space-y-6">
          {/* Error Alert */}
          {error && (
            <div className="bg-error-background border border-error-text rounded-md p-4">
              <p className="text-error-text text-sm">{error}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Input */}
            <div>
              <Input
                label="Email Address"
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@institution.edu"
                error={error && !email ? 'Email is required' : ''}
                required
              />
            </div>

            {/* Password Input */}
            <div>
              <Input
                label="Password"
                type="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                error={error && !password ? 'Password is required' : ''}
                required
              />
            </div>

            {/* Forgot Password Link */}
            <div className="text-right">
              <a href="#" className="text-text-secondary hover:text-brand-primary text-sm transition-colors">
                Forgot password?
              </a>
            </div>

            {/* Sign In Button */}
            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              isLoading={isLoading}
              disabled={isLoading}
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border-subtle"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-surface text-text-muted">New to Institution Portal?</span>
            </div>
          </div>

          {/* Sign Up Link */}
          <div className="text-center">
            <p className="text-text-secondary">
              Don't have an account?{' '}
              <a href="/signup" className="text-brand-primary hover:text-brand-primary-hover font-medium transition-colors">
                Request Access
              </a>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-text-muted text-xs">
          <p>
            By signing in, you agree to our{' '}
            <a href="#" className="text-brand-primary hover:underline">
              Terms of Service
            </a>
            {' '}&{' '}
            <a href="#" className="text-brand-primary hover:underline">
              Privacy Policy
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
