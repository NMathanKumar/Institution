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
import { AuthUser } from '@/types';

/**
 * Authentication Service
 *
 * Provides authentication operations using AWS Amplify Cognito:
 * - Sign in with email/password
 * - Sign up for new account
 * - Confirm email address
 * - Sign out
 * - Get current authenticated user
 *
 * All methods handle errors and return user-friendly error messages.
 *
 * Flow:
 * 1. User signs up with email/password
 * 2. Confirmation code sent to email
 * 3. User confirms email with code
 * 4. User signs in with email/password
 * 5. JWT tokens stored securely by Amplify
 * 6. Protected API calls include auth token automatically
 */

/**
 * Sign In with Email & Password
 *
 * Authenticates user and returns session tokens.
 * Tokens are stored securely by Amplify.
 *
 * @param email - User's email address
 * @param password - User's password
 * @returns {Promise<AuthUser>} Authenticated user data
 * @throws {Error} If sign in fails (invalid credentials, user not found, etc.)
 */
export const authSignIn = async (email: string, password: string): Promise<AuthUser> => {
  if (!isCognitoConfigured()) {
    throw new Error('Authentication service is not configured. Please contact your administrator.');
  }

  try {
    const response = await signIn({
      username: email,
      password,
    });

    if (response.isSignedIn) {
      const user = await getCurrentUser();
      return {
        username: user.username,
        email: user.signInDetails?.loginId || email,
      };
    }

    if (response.nextStep?.signInStep === 'CONFIRM_SIGN_IN_WITH_NEW_PASSWORD_REQUIRED') {
      throw new Error('A password update is required before signing in.');
    }

    if (response.nextStep?.signInStep === 'CONFIRM_SIGN_UP') {
      throw new Error('Please confirm your email address before signing in.');
    }

    throw new Error('Sign in could not be completed.');
  } catch (error) {
    throw new Error(getAuthErrorMessage(error));
  }
};

/**
 * Sign Up with Email & Password
 *
 * Creates new user account.
 * Sends confirmation code to email.
 * User must confirm email before signing in.
 *
 * @param email - User's email address
 * @param password - User's password (must meet requirements)
 * @param attributes - Optional user attributes (name, phone, etc.)
 * @returns {Promise<{userSub: string}>} User ID (sub)
 * @throws {Error} If sign up fails (email exists, invalid password, etc.)
 */
export const authSignUp = async (
  email: string,
  password: string,
  attributes?: Record<string, string>
): Promise<{ userSub: string }> => {
  try {
    const response = await signUp({
      username: email,
      password,
      options: {
        userAttributes: {
          email,
          ...attributes,
        },
      },
    });

    return { userSub: response.userId ?? '' };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Sign up failed';
    throw new Error(message);
  }
};

/**
 * Confirm Sign Up with Email Verification Code
 *
 * Confirms user email address using code sent to email.
 * User can only sign in after email is confirmed.
 *
 * @param email - User's email address
 * @param confirmationCode - 6-digit code from email
 * @returns {Promise<void>}
 * @throws {Error} If confirmation fails (invalid code, expired, etc.)
 */
export const authConfirmSignUp = async (email: string, confirmationCode: string): Promise<void> => {
  try {
    await confirmSignUp({
      username: email,
      confirmationCode,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Confirmation failed';
    throw new Error(message);
  }
};

/**
 * Sign Out
 *
 * Clears session and signs out user globally across all devices.
 *
 * @returns {Promise<void>}
 * @throws {Error} If sign out fails
 */
export const authSignOut = async (): Promise<void> => {
  try {
    await signOut();
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Sign out failed';
    throw new Error(message);
  }
};

/**
 * Get Current Authenticated User
 *
 * Retrieves information about the currently authenticated user.
 * Returns null if no user is signed in.
 *
 * @returns {Promise<AuthUser | null>} Current user or null if not signed in
 * @throws {Error} If retrieval fails
 */
export const authGetCurrentUser = async (): Promise<AuthUser | null> => {
  if (!isCognitoConfigured()) {
    return null;
  }

  try {
    const session = await fetchAuthSession();
    if (!session.tokens?.accessToken) {
      return null;
    }
    const user = await getCurrentUser();
    return {
      username: user.username,
      email: user.signInDetails?.loginId || user.username,
    };
  } catch (error) {
    if (error instanceof Error && error.message.includes('not authenticated')) {
      return null;
    }
    return null;
  }
};

/**
 * Request Password Reset
 *
 * Initiates a password reset via AWS Cognito when configured.
 */
export const authResetPassword = async (email: string): Promise<void> => {
  if (!isCognitoConfigured()) {
    throw new Error('Password reset service is not configured. Please contact your administrator.');
  }

  try {
    await resetPassword({ username: email });
  } catch (error) {
    throw new Error(getAuthErrorMessage(error));
  }
};

/**
 * Handle Authentication Errors
 *
 * Converts AWS Amplify error messages to user-friendly messages.
 *
 * @param error - Error from Amplify
 * @returns {string} User-friendly error message
 */
export const getAuthErrorMessage = (error: unknown): string => {
  if (error instanceof Error) {
    const message = error.message;

    // Handle common Cognito errors
    if (message.includes('UserNotConfirmedException')) {
      return 'Please confirm your email address first.';
    }
    if (message.includes('NotAuthorizedException')) {
      return 'Invalid email or password.';
    }
    if (message.includes('UserNotFoundException')) {
      return 'User account not found.';
    }
    if (message.includes('UsernameExistsException')) {
      return 'Email address already registered.';
    }
    if (message.includes('InvalidPasswordException')) {
      return 'Password does not meet requirements.';
    }
    if (message.includes('CodeMismatchException')) {
      return 'Invalid confirmation code.';
    }
    if (message.includes('ExpiredCodeException')) {
      return 'Confirmation code has expired.';
    }
    if (message.includes('LimitExceededException')) {
      return 'Too many attempts. Please try again later.';
    }

    return message;
  }

  return 'An unexpected error occurred. Please try again.';
};

/**
 * Authentication Service Interface
 *
 * Exported for type checking and documentation
 */
export const authService = {
  signIn: authSignIn,
  signUp: authSignUp,
  confirmSignUp: authConfirmSignUp,
  signOut: authSignOut,
  getCurrentUser: authGetCurrentUser,
  resetPassword: authResetPassword,
  getErrorMessage: getAuthErrorMessage,
};

export default authService;
