import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { ForgetPassword } from '@components/auth/ForgetPassword';

function renderForgetPassword(props: React.ComponentProps<typeof ForgetPassword> = {}) {
  return render(
    <MemoryRouter initialEntries={['/forget-password']}>
      <ForgetPassword {...props} />
    </MemoryRouter>
  );
}

describe('ForgetPassword', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders Results Service Portal branding, Reset your password form, and Back to sign in link', () => {
    renderForgetPassword();

    expect(screen.getByLabelText('IDP')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 1, name: 'Results Service Portal' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Reset your password' })
    ).toBeInTheDocument();
    expect(
      screen.getByText("Enter your work email and we'll send you a reset link.")
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/work email/i)).toHaveAttribute(
      'placeholder',
      'you@institution.edu'
    );
    expect(screen.getByRole('button', { name: 'Send reset link' })).toHaveAttribute(
      'type',
      'submit'
    );
    expect(screen.getByRole('link', { name: /back to sign in/i })).toHaveAttribute(
      'href',
      '/signin'
    );
  });

  it('validates required and valid email format before submitting', async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn();
    renderForgetPassword({ onSubmit });

    await user.click(screen.getByRole('button', { name: 'Send reset link' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Work email is required');
    expect(screen.getByLabelText(/work email/i)).toHaveAttribute('aria-invalid', 'true');
    expect(onSubmit).not.toHaveBeenCalled();

    await user.type(screen.getByLabelText(/work email/i), 'invalid-email');
    expect(screen.queryByText('Work email is required')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Send reset link' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Please enter a valid work email address');
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('shows loading state and renders success state when reset link request succeeds', async () => {
    const user = userEvent.setup();
    let resolveSubmit!: () => void;
    const onSubmit = jest.fn(
      () =>
        new Promise<void>((resolve) => {
          resolveSubmit = resolve;
        })
    );
    renderForgetPassword({ onSubmit });

    await user.type(screen.getByLabelText(/work email/i), '  officer@institution.edu  ');
    await user.click(screen.getByRole('button', { name: 'Send reset link' }));

    expect(onSubmit).toHaveBeenCalledWith('officer@institution.edu');
    const loadingBtn = screen.getByRole('button', { name: /loading/i });
    expect(loadingBtn).toBeDisabled();
    expect(loadingBtn).toHaveAttribute('aria-busy', 'true');
    expect(screen.getByLabelText(/work email/i)).toBeDisabled();

    resolveSubmit();

    await waitFor(() => {
      expect(
        screen.getByRole('heading', { level: 2, name: 'Check your inbox' })
      ).toBeInTheDocument();
    });
    expect(screen.getByRole('status')).toHaveTextContent(
      /a reset link has been sent to officer@institution\.edu/i
    );
    expect(screen.getByRole('link', { name: /back to sign in/i })).toHaveAttribute(
      'href',
      '/signin'
    );
  });

  it('shows error state on failure and when password reset service is unconfigured', async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn().mockRejectedValue(new Error('Too many reset requests.'));
    const { unmount } = renderForgetPassword({ onSubmit });

    await user.type(screen.getByLabelText(/work email/i), 'officer@institution.edu');
    await user.click(screen.getByRole('button', { name: 'Send reset link' }));

    await waitFor(() => {
      expect(screen.getByTestId('alert-error')).toHaveTextContent('Too many reset requests.');
    });

    unmount();
    renderForgetPassword();

    await user.type(screen.getByLabelText(/work email/i), 'officer@institution.edu');
    await user.click(screen.getByRole('button', { name: 'Send reset link' }));

    await waitFor(() => {
      expect(screen.getByTestId('alert-error')).toHaveTextContent(
        /password reset service is not configured/i
      );
    });
  });

  it('supports keyboard submission with Enter', async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn().mockResolvedValue(undefined);
    renderForgetPassword({ onSubmit });

    await user.tab();
    expect(screen.getByLabelText(/work email/i)).toHaveFocus();

    await user.keyboard('officer@institution.edu{Enter}');

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith('officer@institution.edu');
    });
  });
});
