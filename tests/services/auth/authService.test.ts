import {
  signIn,
  signUp,
  confirmSignUp,
  signOut,
  getCurrentUser,
  fetchAuthSession,
  resetPassword,
} from 'aws-amplify/auth';
import { isCognitoConfigured } from '@/config/awsConfig';
import {
  authSignIn,
  authSignUp,
  authConfirmSignUp,
  authSignOut,
  authGetCurrentUser,
  authResetPassword,
  getAuthErrorMessage,
} from '@/services/auth/authService';

jest.mock('@/config/awsConfig', () => ({
  isCognitoConfigured: jest.fn(() => true),
}));

const mockIsCognitoConfigured = isCognitoConfigured as jest.MockedFunction<
  typeof isCognitoConfigured
>;

describe('authService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockIsCognitoConfigured.mockReturnValue(true);
  });

  describe('authSignIn', () => {
    it('throws when Cognito is not configured', async () => {
      mockIsCognitoConfigured.mockReturnValue(false);
      await expect(authSignIn('user@institution.edu', 'Secret123!')).rejects.toThrow(
        /authentication service is not configured/i
      );
      expect(signIn).not.toHaveBeenCalled();
    });

    it('returns authenticated user on successful sign-in', async () => {
      (signIn as jest.Mock).mockResolvedValue({ isSignedIn: true });
      (getCurrentUser as jest.Mock).mockResolvedValue({
        username: 'user-123',
        signInDetails: { loginId: 'officer@institution.edu' },
      });

      const result = await authSignIn('officer@institution.edu', 'Secret123!');
      expect(result).toEqual({
        username: 'user-123',
        email: 'officer@institution.edu',
      });
    });

    it('falls back to submitted email when loginId is absent', async () => {
      (signIn as jest.Mock).mockResolvedValue({ isSignedIn: true });
      (getCurrentUser as jest.Mock).mockResolvedValue({ username: 'user-123' });

      const result = await authSignIn('officer@institution.edu', 'Secret123!');
      expect(result).toEqual({
        username: 'user-123',
        email: 'officer@institution.edu',
      });
    });

    it('handles nextStep sign-in challenges and generic failures', async () => {
      (signIn as jest.Mock).mockResolvedValue({
        isSignedIn: false,
        nextStep: { signInStep: 'CONFIRM_SIGN_IN_WITH_NEW_PASSWORD_REQUIRED' },
      });
      await expect(authSignIn('u@e.edu', 'p')).rejects.toThrow(/password update is required/i);

      (signIn as jest.Mock).mockResolvedValue({
        isSignedIn: false,
        nextStep: { signInStep: 'CONFIRM_SIGN_UP' },
      });
      await expect(authSignIn('u@e.edu', 'p')).rejects.toThrow(/confirm your email/i);

      (signIn as jest.Mock).mockResolvedValue({
        isSignedIn: false,
        nextStep: { signInStep: 'DONE' },
      });
      await expect(authSignIn('u@e.edu', 'p')).rejects.toThrow(/could not be completed/i);
    });

    it('maps Cognito exceptions via getAuthErrorMessage', async () => {
      (signIn as jest.Mock).mockRejectedValue(new Error('NotAuthorizedException: bad credentials'));
      await expect(authSignIn('u@e.edu', 'p')).rejects.toThrow('Invalid email or password.');
    });
  });

  describe('authSignUp / authConfirmSignUp / authSignOut', () => {
    it('registers user and returns userSub', async () => {
      (signUp as jest.Mock).mockResolvedValue({ userId: 'sub-1' });
      await expect(authSignUp('u@e.edu', 'Pass123!', { name: 'Ada' })).resolves.toEqual({
        userSub: 'sub-1',
      });

      (signUp as jest.Mock).mockResolvedValue({});
      await expect(authSignUp('u@e.edu', 'Pass123!')).resolves.toEqual({ userSub: '' });
    });

    it('handles signUp errors', async () => {
      (signUp as jest.Mock).mockRejectedValue(new Error('Email exists'));
      await expect(authSignUp('u@e.edu', 'Pass123!')).rejects.toThrow('Email exists');

      (signUp as jest.Mock).mockRejectedValue('raw error');
      await expect(authSignUp('u@e.edu', 'Pass123!')).rejects.toThrow('Sign up failed');
    });

    it('confirms sign up and handles errors', async () => {
      (confirmSignUp as jest.Mock).mockResolvedValue(undefined);
      await expect(authConfirmSignUp('u@e.edu', '123456')).resolves.toBeUndefined();

      (confirmSignUp as jest.Mock).mockRejectedValue(new Error('Bad code'));
      await expect(authConfirmSignUp('u@e.edu', '123456')).rejects.toThrow('Bad code');

      (confirmSignUp as jest.Mock).mockRejectedValue(null);
      await expect(authConfirmSignUp('u@e.edu', '123456')).rejects.toThrow('Confirmation failed');
    });

    it('signs out and handles errors', async () => {
      (signOut as jest.Mock).mockResolvedValue(undefined);
      await expect(authSignOut()).resolves.toBeUndefined();

      (signOut as jest.Mock).mockRejectedValue(new Error('Network error'));
      await expect(authSignOut()).rejects.toThrow('Network error');

      (signOut as jest.Mock).mockRejectedValue(123);
      await expect(authSignOut()).rejects.toThrow('Sign out failed');
    });
  });

  describe('authGetCurrentUser', () => {
    it('returns null when unconfigured or no access token exists', async () => {
      mockIsCognitoConfigured.mockReturnValue(false);
      await expect(authGetCurrentUser()).resolves.toBeNull();

      mockIsCognitoConfigured.mockReturnValue(true);
      (fetchAuthSession as jest.Mock).mockResolvedValue({ tokens: null });
      await expect(authGetCurrentUser()).resolves.toBeNull();
    });

    it('returns current user when session token exists', async () => {
      (fetchAuthSession as jest.Mock).mockResolvedValue({ tokens: { accessToken: 'tok' } });
      (getCurrentUser as jest.Mock).mockResolvedValue({
        username: 'u-1',
        signInDetails: { loginId: 'u@e.edu' },
      });
      await expect(authGetCurrentUser()).resolves.toEqual({
        username: 'u-1',
        email: 'u@e.edu',
      });

      (getCurrentUser as jest.Mock).mockResolvedValue({ username: 'u-2' });
      await expect(authGetCurrentUser()).resolves.toEqual({
        username: 'u-2',
        email: 'u-2',
      });
    });

    it('returns null when getCurrentUser throws', async () => {
      (fetchAuthSession as jest.Mock).mockRejectedValue(new Error('User is not authenticated'));
      await expect(authGetCurrentUser()).resolves.toBeNull();

      (fetchAuthSession as jest.Mock).mockRejectedValue(new Error('Unexpected'));
      await expect(authGetCurrentUser()).resolves.toBeNull();
    });
  });

  describe('authResetPassword', () => {
    it('throws when unconfigured', async () => {
      mockIsCognitoConfigured.mockReturnValue(false);
      await expect(authResetPassword('u@e.edu')).rejects.toThrow(
        /password reset service is not configured/i
      );
    });

    it('calls Amplify resetPassword and maps errors', async () => {
      (resetPassword as jest.Mock).mockResolvedValue(undefined);
      await expect(authResetPassword('u@e.edu')).resolves.toBeUndefined();
      expect(resetPassword).toHaveBeenCalledWith({ username: 'u@e.edu' });

      (resetPassword as jest.Mock).mockRejectedValue(new Error('LimitExceededException'));
      await expect(authResetPassword('u@e.edu')).rejects.toThrow(
        'Too many attempts. Please try again later.'
      );
    });
  });

  describe('getAuthErrorMessage', () => {
    it('maps all Cognito exceptions and fallback values', () => {
      expect(getAuthErrorMessage(new Error('UserNotConfirmedException'))).toBe(
        'Please confirm your email address first.'
      );
      expect(getAuthErrorMessage(new Error('NotAuthorizedException'))).toBe(
        'Invalid email or password.'
      );
      expect(getAuthErrorMessage(new Error('UserNotFoundException'))).toBe(
        'User account not found.'
      );
      expect(getAuthErrorMessage(new Error('UsernameExistsException'))).toBe(
        'Email address already registered.'
      );
      expect(getAuthErrorMessage(new Error('InvalidPasswordException'))).toBe(
        'Password does not meet requirements.'
      );
      expect(getAuthErrorMessage(new Error('CodeMismatchException'))).toBe(
        'Invalid confirmation code.'
      );
      expect(getAuthErrorMessage(new Error('ExpiredCodeException'))).toBe(
        'Confirmation code has expired.'
      );
      expect(getAuthErrorMessage(new Error('LimitExceededException'))).toBe(
        'Too many attempts. Please try again later.'
      );
      expect(getAuthErrorMessage(new Error('Custom error'))).toBe('Custom error');
      expect(getAuthErrorMessage('unknown')).toBe(
        'An unexpected error occurred. Please try again.'
      );
    });
  });
});
