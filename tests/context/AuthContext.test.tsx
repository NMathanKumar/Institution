import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { AuthProvider } from '@/context/AuthContext';
import { useAuth } from '@/hooks/useAuth';
import * as awsConfig from '@/config/awsConfig';
import * as authService from '@/services/auth/authService';

function AuthConsumer() {
  const { authenticatedUser, isLoading, error, signIn, signOut, clearError } = useAuth();
  return (
    <div>
      <div data-testid="loading">{String(isLoading)}</div>
      <div data-testid="user">{authenticatedUser ? authenticatedUser.email : 'anonymous'}</div>
      <div data-testid="error">{error ?? ''}</div>
      <button
        type="button"
        onClick={() => {
          signIn({ email: 'officer@institution.edu', password: 'secret' }).catch(() => undefined);
        }}
      >
        Sign in
      </button>
      <button type="button" onClick={() => void signOut()}>
        Sign out
      </button>
      <button type="button" onClick={clearError}>
        Clear error
      </button>
    </div>
  );
}

describe('AuthContext', () => {
  beforeEach(() => {
    window.localStorage.clear();
    jest.restoreAllMocks();
  });

  it('throws when useAuth is called outside AuthProvider', () => {
    const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<AuthConsumer />)).toThrow('useAuth must be used within an AuthProvider');
    spy.mockRestore();
  });

  it('does not bootstrap fake authentication from localStorage', () => {
    window.localStorage.setItem(
      'authUser',
      JSON.stringify({ username: 'fake', email: 'fake@example.com' })
    );

    render(
      <AuthProvider>
        <AuthConsumer />
      </AuthProvider>
    );

    expect(screen.getByTestId('user')).toHaveTextContent('anonymous');
  });

  it('rejects sign-in when no onAuthenticate adapter is configured and clears error', async () => {
    render(
      <AuthProvider>
        <AuthConsumer />
      </AuthProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));

    await waitFor(() => {
      expect(screen.getByTestId('error')).toHaveTextContent(
        /authentication service is not configured/i
      );
    });
    expect(screen.getByTestId('user')).toHaveTextContent('anonymous');

    fireEvent.click(screen.getByRole('button', { name: 'Clear error' }));
    expect(screen.getByTestId('error')).toHaveTextContent('');
  });

  it('delegates to onAuthenticate when provided and clears state on signOut without localStorage', async () => {
    const onAuthenticate = jest.fn().mockResolvedValue({
      username: 'officer',
      email: 'officer@institution.edu',
    });

    render(
      <AuthProvider onAuthenticate={onAuthenticate}>
        <AuthConsumer />
      </AuthProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));

    await waitFor(() => {
      expect(screen.getByTestId('user')).toHaveTextContent('officer@institution.edu');
    });
    expect(window.localStorage.getItem('authUser')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Sign out' }));
    await waitFor(() => {
      expect(screen.getByTestId('user')).toHaveTextContent('anonymous');
    });
  });

  it('restores Cognito session on mount and calls authSignOut when Cognito is configured', async () => {
    jest.spyOn(awsConfig, 'isCognitoConfigured').mockReturnValue(true);
    const getUserSpy = jest
      .spyOn(authService, 'authGetCurrentUser')
      .mockResolvedValue({ username: 'cog-user', email: 'cog@institution.edu' });
    const signOutSpy = jest.spyOn(authService, 'authSignOut').mockResolvedValue(undefined);

    render(
      <AuthProvider>
        <AuthConsumer />
      </AuthProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId('user')).toHaveTextContent('cog@institution.edu');
    });
    expect(screen.getByTestId('loading')).toHaveTextContent('false');
    expect(getUserSpy).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: 'Sign out' }));
    await waitFor(() => {
      expect(screen.getByTestId('user')).toHaveTextContent('anonymous');
    });
    expect(signOutSpy).toHaveBeenCalledTimes(1);
  });

  it('surfaces non-Error rejections with fallback message', async () => {
    const onAuthenticate = jest.fn().mockRejectedValue('bad');
    render(
      <AuthProvider onAuthenticate={onAuthenticate}>
        <AuthConsumer />
      </AuthProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
    await waitFor(() => {
      expect(screen.getByTestId('error')).toHaveTextContent(
        'Unable to sign in. Please check your credentials.'
      );
    });
  });
});
