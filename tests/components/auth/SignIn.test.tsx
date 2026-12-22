import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import { SignIn } from '@components/auth/SignIn';

const mockNavigate = jest.fn();

jest.mock('react-router-dom', () => {
  const actual = jest.requireActual<typeof import('react-router-dom')>('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

function renderSignIn(
  props: React.ComponentProps<typeof SignIn> = {},
  onAuthenticate?: React.ComponentProps<typeof AuthProvider>['onAuthenticate']
) {
  return render(
    <MemoryRouter initialEntries={['/signin']}>
      <AuthProvider onAuthenticate={onAuthenticate}>
        <SignIn {...props} />
      </AuthProvider>
    </MemoryRouter>
  );
}

describe('SignIn (MSP-345)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    window.localStorage.clear();
  });

  it('renders Results Service Portal branding, illustration, form fields, and action links', () => {
    renderSignIn();

    expect(screen.getByLabelText('IDP')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 1, name: 'Results Service Portal' })
    ).toBeInTheDocument();
    expect(screen.getByAltText('Institution representative holding a tablet')).toBeInTheDocument();
    expect(screen.getByLabelText(/work email/i)).toHaveAttribute(
      'placeholder',
      'you@institution.edu'
    );
    expect(screen.getByLabelText('Password')).toHaveAttribute('placeholder', 'Enter password');
    expect(screen.getByRole('button', { name: 'Forgot password?' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Sign in' })).toHaveAttribute('type', 'submit');
    expect(screen.getByRole('button', { name: 'Request access' })).toBeInTheDocument();
  });

  it('shows required field errors when submitting empty form and clears them on input', async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn();
    renderSignIn({ onSubmit });

    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    const alerts = screen.getAllByRole('alert');
    expect(alerts.map((el) => el.textContent)).toEqual([
      'Work email is required',
      'Password is required',
    ]);
    expect(screen.getByLabelText(/work email/i)).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByLabelText('Password')).toHaveAttribute('aria-invalid', 'true');
    expect(onSubmit).not.toHaveBeenCalled();

    await user.type(screen.getByLabelText(/work email/i), 'admin@institution.edu');
    expect(screen.queryByText('Work email is required')).not.toBeInTheDocument();

    await user.type(screen.getByLabelText('Password'), 'ValidPass123!');
    expect(screen.queryByText('Password is required')).not.toBeInTheDocument();
  });

  it('validates email format before calling onSubmit', async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn();
    renderSignIn({ onSubmit });

    await user.type(screen.getByLabelText(/work email/i), 'not-an-email');
    await user.type(screen.getByLabelText('Password'), 'Secret123!');
    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    const emailInput = screen.getByLabelText(/work email/i);
    expect(emailInput).toHaveAttribute('aria-invalid', 'true');
    expect(emailInput).toHaveAttribute('aria-describedby', 'email-error');
    expect(screen.getByRole('alert')).toHaveTextContent('Please enter a valid work email address');
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('toggles password visibility with accessible button state', async () => {
    const user = userEvent.setup();
    renderSignIn();

    const passwordInput = screen.getByLabelText('Password');
    const toggleButton = screen.getByRole('button', { name: 'Show password' });

    expect(passwordInput).toHaveAttribute('type', 'password');
    expect(toggleButton).toHaveAttribute('aria-pressed', 'false');

    await user.click(toggleButton);
    expect(passwordInput).toHaveAttribute('type', 'text');
    expect(screen.getByRole('button', { name: 'Hide password' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );

    await user.click(screen.getByRole('button', { name: 'Hide password' }));
    expect(passwordInput).toHaveAttribute('type', 'password');
  });

  it('shows loading state and disables controls while submission is pending', async () => {
    const user = userEvent.setup();
    let resolveSubmit!: () => void;
    const onSubmit = jest.fn(
      () =>
        new Promise<void>((resolve) => {
          resolveSubmit = resolve;
        })
    );

    renderSignIn({ onSubmit });

    await user.type(screen.getByLabelText(/work email/i), '  admin@institution.edu  ');
    await user.type(screen.getByLabelText('Password'), 'Secret123!');
    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    expect(onSubmit).toHaveBeenCalledWith({
      email: 'admin@institution.edu',
      password: 'Secret123!',
    });

    const loadingButton = screen.getByRole('button', { name: /loading/i });
    expect(loadingButton).toBeDisabled();
    expect(loadingButton).toHaveAttribute('aria-busy', 'true');
    expect(screen.getByLabelText(/work email/i)).toBeDisabled();
    expect(screen.getByLabelText('Password')).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Forgot password?' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Request access' })).toBeDisabled();

    resolveSubmit();
    await waitFor(() => expect(mockNavigate).toHaveBeenCalledWith('/dashboard', { replace: true }));
  });

  it('displays error alert and does not navigate when authentication fails', async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn().mockRejectedValue(new Error('Invalid email or password.'));
    renderSignIn({ onSubmit });

    await user.type(screen.getByLabelText(/work email/i), 'admin@institution.edu');
    await user.type(screen.getByLabelText('Password'), 'WrongPassword');
    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    await waitFor(() => {
      expect(screen.getByTestId('alert-error')).toHaveTextContent('Invalid email or password.');
    });
    expect(mockNavigate).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Sign in' })).toBeEnabled();
  });

  it('does not accept arbitrary credentials or use localStorage when no auth provider is configured', async () => {
    const user = userEvent.setup();
    renderSignIn();

    await user.type(screen.getByLabelText(/work email/i), 'anyone@institution.edu');
    await user.type(screen.getByLabelText('Password'), 'anything');
    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    await waitFor(() => {
      expect(screen.getByTestId('alert-error')).toHaveTextContent(
        /authentication service is not configured/i
      );
    });
    expect(mockNavigate).not.toHaveBeenCalled();
    expect(window.localStorage.getItem('authUser')).toBeNull();
  });

  it('supports keyboard form submission with Enter and tab navigation across controls', async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn().mockResolvedValue(undefined);
    renderSignIn({ onSubmit });

    await user.tab();
    expect(screen.getByLabelText(/work email/i)).toHaveFocus();

    await user.keyboard('officer@institution.edu');
    await user.tab();
    expect(screen.getByRole('button', { name: 'Forgot password?' })).toHaveFocus();

    await user.tab();
    expect(screen.getByLabelText('Password')).toHaveFocus();

    await user.keyboard('SecurePass123!{Enter}');

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        email: 'officer@institution.edu',
        password: 'SecurePass123!',
      });
    });
    expect(mockNavigate).toHaveBeenCalledWith('/dashboard', { replace: true });
  });

  it('handles Forgot password and Request access callbacks and navigation', () => {
    const onForgotPassword = jest.fn();
    const onRequestAccess = jest.fn();
    const { unmount } = renderSignIn({ onForgotPassword, onRequestAccess });

    fireEvent.click(screen.getByRole('button', { name: 'Forgot password?' }));
    fireEvent.click(screen.getByRole('button', { name: 'Request access' }));
    expect(onForgotPassword).toHaveBeenCalledTimes(1);
    expect(onRequestAccess).toHaveBeenCalledTimes(1);

    unmount();
    renderSignIn();

    fireEvent.click(screen.getByRole('button', { name: 'Forgot password?' }));
    expect(mockNavigate).toHaveBeenCalledWith('/forget-password');

    fireEvent.click(screen.getByRole('button', { name: 'Request access' }));
    expect(mockNavigate).toHaveBeenCalledWith('/request-access');
  });
});
