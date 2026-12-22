import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { RequestAccess } from '@components/auth/RequestAccess';

const mockNavigate = jest.fn();

jest.mock('react-router-dom', () => {
  const actual = jest.requireActual<typeof import('react-router-dom')>('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

function renderRequestAccess(props: React.ComponentProps<typeof RequestAccess> = {}) {
  return render(
    <MemoryRouter initialEntries={['/request-access']}>
      <RequestAccess {...props} />
    </MemoryRouter>
  );
}

async function fillMandatoryFields(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText(/institution name/i), 'University of Sydney');
  await user.selectOptions(screen.getByLabelText(/institution type/i), 'University');
  await user.selectOptions(screen.getByLabelText(/country/i), 'Australia');
  await user.type(screen.getByLabelText(/full name/i), 'Jane Smith');
  await user.type(screen.getByLabelText(/job title/i), 'Admissions Officer');
  await user.type(screen.getByLabelText(/work email/i), 'jane@sydney.edu.au');
}

describe('RequestAccess (MSP-346)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    window.localStorage.clear();
  });

  it('renders branding, illustration, all form fields, dropdown options, and Sign in link', () => {
    renderRequestAccess();

    expect(
      screen.getByRole('heading', { level: 1, name: 'Sign up to verify results' })
    ).toBeInTheDocument();
    expect(screen.getByText('Get Started with Results Verification')).toBeInTheDocument();
    expect(
      screen.getByAltText('Institution representative holding a notebook')
    ).toBeInTheDocument();

    expect(screen.getByLabelText(/institution name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/institution type/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/country/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/job title/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/work email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/business telephone number/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/website/i)).toBeInTheDocument();
    expect(
      screen.getByLabelText(/approx\. international applicants per year/i)
    ).toBeInTheDocument();

    const institutionTypeSelect = screen.getByLabelText(/institution type/i);
    for (const type of ['University', 'College', 'Language school', 'Other']) {
      expect(within(institutionTypeSelect).getByRole('option', { name: type })).toBeInTheDocument();
    }

    const countrySelect = screen.getByLabelText(/country/i);
    for (const country of [
      'Australia',
      'United Kingdom',
      'Canada',
      'United States',
      'New Zealand',
      'Other',
    ]) {
      expect(within(countrySelect).getByRole('option', { name: country })).toBeInTheDocument();
    }

    for (const range of ['Under 100', '100–500', '500–2,000', '2,000–10,000', '10,000+']) {
      expect(screen.getByRole('option', { name: range })).toBeInTheDocument();
    }

    for (const band of ['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'N/A']) {
      expect(screen.getByRole('button', { name: band })).toHaveAttribute('aria-pressed', 'false');
    }

    expect(screen.getByRole('button', { name: 'Submit registration' })).toHaveAttribute(
      'type',
      'submit'
    );
    expect(screen.getByRole('link', { name: 'Sign in here' })).toHaveAttribute('href', '/signin');
  });

  it('validates all mandatory fields and clears errors as user fills them', async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn();
    renderRequestAccess({ onSubmit });

    await user.click(screen.getByRole('button', { name: 'Submit registration' }));

    const alerts = screen.getAllByRole('alert');
    expect(alerts.map((a) => a.textContent)).toEqual([
      'Institution name is required',
      'Institution type is required',
      'Country is required',
      'Full name is required',
      'Job title is required',
      'Work email is required',
    ]);
    expect(onSubmit).not.toHaveBeenCalled();

    await user.type(screen.getByLabelText(/institution name/i), 'University of Sydney');
    expect(screen.queryByText('Institution name is required')).not.toBeInTheDocument();
  });

  it('validates work email format before submission', async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn();
    renderRequestAccess({ onSubmit });

    await user.type(screen.getByLabelText(/institution name/i), 'University of Sydney');
    await user.selectOptions(screen.getByLabelText(/institution type/i), 'University');
    await user.selectOptions(screen.getByLabelText(/country/i), 'Australia');
    await user.type(screen.getByLabelText(/full name/i), 'Jane Smith');
    await user.type(screen.getByLabelText(/job title/i), 'Admissions Officer');
    await user.type(screen.getByLabelText(/work email/i), 'invalid-email');

    await user.click(screen.getByRole('button', { name: 'Submit registration' }));

    const emailInput = screen.getByLabelText(/work email/i);
    expect(emailInput).toHaveAttribute('aria-invalid', 'true');
    expect(emailInput).toHaveAttribute('aria-describedby', 'email-error');
    expect(screen.getByRole('alert')).toHaveTextContent('Please enter a valid work email address');
    expect(onSubmit).not.toHaveBeenCalled();
  }, 15000);

  it('shows loading state while submitting and renders success state upon completion without localStorage', async () => {
    const user = userEvent.setup();
    let resolveSubmit!: () => void;
    const onSubmit = jest.fn(
      () =>
        new Promise<void>((resolve) => {
          resolveSubmit = resolve;
        })
    );

    renderRequestAccess({ onSubmit });

    await fillMandatoryFields(user);
    await user.type(screen.getByLabelText(/business telephone number/i), '+61 2 9351 2222');
    await user.type(screen.getByLabelText(/website/i), 'https://www.sydney.edu.au');
    await user.selectOptions(
      screen.getByLabelText(/approx\. international applicants per year/i),
      '2,000–10,000'
    );
    await user.click(screen.getByRole('button', { name: 'B2' }));
    expect(screen.getByRole('button', { name: 'B2' })).toHaveAttribute('aria-pressed', 'true');

    await user.click(screen.getByRole('button', { name: 'Submit registration' }));

    expect(onSubmit).toHaveBeenCalledWith({
      institutionName: 'University of Sydney',
      institutionType: 'University',
      country: 'Australia',
      fullName: 'Jane Smith',
      jobTitle: 'Admissions Officer',
      email: 'jane@sydney.edu.au',
      telephone: '+61 2 9351 2222',
      website: 'https://www.sydney.edu.au',
      applicantsPerYear: '2,000–10,000',
      englishRequirement: 'B2',
    });

    const loadingBtn = screen.getByRole('button', { name: /loading/i });
    expect(loadingBtn).toBeDisabled();
    expect(loadingBtn).toHaveAttribute('aria-busy', 'true');
    expect(screen.getByLabelText(/institution name/i)).toBeDisabled();

    resolveSubmit();

    await waitFor(() => {
      expect(
        screen.getByRole('heading', { level: 1, name: 'Access request submitted' })
      ).toBeInTheDocument();
    });
    expect(screen.getByTestId('alert-success')).toHaveTextContent(/within 3 business days/i);
    expect(window.localStorage.length).toBe(0);

    fireEvent.click(screen.getByRole('button', { name: 'Return to sign in' }));
    expect(mockNavigate).toHaveBeenCalledWith('/signin');
  }, 15000);

  it('shows error state on adapter rejection', async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn().mockRejectedValue(new Error('Submission temporarily unavailable.'));
    renderRequestAccess({ onSubmit });

    await fillMandatoryFields(user);
    await user.click(screen.getByRole('button', { name: 'Submit registration' }));

    await waitFor(() => {
      expect(screen.getByTestId('alert-error')).toHaveTextContent(
        'Submission temporarily unavailable.'
      );
    });
    expect(screen.getByLabelText(/institution name/i)).toHaveValue('University of Sydney');
  }, 15000);

  it('rejects submission without fake success when no backend adapter is configured', async () => {
    const user = userEvent.setup();
    renderRequestAccess();

    await fillMandatoryFields(user);
    await user.click(screen.getByRole('button', { name: 'Submit registration' }));

    await waitFor(() => {
      expect(screen.getByTestId('alert-error')).toHaveTextContent(
        /submission service is not configured/i
      );
    });
    expect(screen.queryByTestId('alert-success')).not.toBeInTheDocument();
    expect(window.localStorage.length).toBe(0);
  }, 15000);

  it('supports keyboard interaction for proficiency band toggle and Enter submission', async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn().mockResolvedValue(undefined);
    renderRequestAccess({ onSubmit });

    const b2Button = screen.getByRole('button', { name: 'B2' });
    b2Button.focus();
    await user.keyboard(' ');
    await waitFor(() => expect(b2Button).toHaveAttribute('aria-pressed', 'true'));
    await user.keyboard(' ');
    await waitFor(() => expect(b2Button).toHaveAttribute('aria-pressed', 'false'));

    await fillMandatoryFields(user);
    await user.keyboard('{Enter}');

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledTimes(1);
    });
  }, 15000);
});
