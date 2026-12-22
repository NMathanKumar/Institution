/**
 * RequestAccess Component Tests (MSP-346)
 *
 * Tests cover:
 * - Initial form rendering
 * - Required field validation
 * - Invalid email validation
 * - Optional telephone number field
 * - Form submission with valid data
 * - Service unavailable feedback
 * - Form value preservation
 * - Keyboard accessibility
 */

import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import RequestAccess from '@/pages/RequestAccess';
import * as requestAccessService from '@/services/requestAccessService';

// Mock the service
jest.mock('@/services/requestAccessService', () => ({
  submitAccessRequest: jest.fn(),
}));

// Mock useNavigate
const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}));

const renderRequestAccess = () => {
  return render(
    <BrowserRouter>
      <RequestAccess />
    </BrowserRouter>,
  );
};

describe('RequestAccess Component (MSP-346)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Initial Rendering', () => {
    it('renders the form with all required fields', () => {
      renderRequestAccess();

      expect(screen.getByText('Request Access')).toBeInTheDocument();
      expect(screen.getByText('Join the Institution Results Service Portal')).toBeInTheDocument();

      expect(screen.getByLabelText(/Institution name/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Institution type/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/^Country/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Full name/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Job title/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Work email/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Business telephone number/i)).toBeInTheDocument();
    });

    it('renders submit and sign in buttons', () => {
      renderRequestAccess();

      expect(screen.getByRole('button', { name: /Request access/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /Sign in/i })).toBeInTheDocument();
    });

    it('does not display error messages initially', () => {
      renderRequestAccess();

      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });

    it('renders the IDP brand logo', () => {
      renderRequestAccess();

      const logo = screen.getByRole('img', { hidden: true });
      expect(logo).toBeInTheDocument();
    });
  });

  describe('Required Field Validation', () => {
    it('shows validation errors for all empty required fields on submit', async () => {
      renderRequestAccess();

      const submitButton = screen.getByRole('button', { name: /Request access/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText('Institution name is required')).toBeInTheDocument();
        expect(screen.getByText('Institution type is required')).toBeInTheDocument();
        expect(screen.getByText('Country is required')).toBeInTheDocument();
        expect(screen.getByText('Full name is required')).toBeInTheDocument();
        expect(screen.getByText('Job title is required')).toBeInTheDocument();
        expect(screen.getByText('Work email is required')).toBeInTheDocument();
      });
    });

    it('clears field error when user starts typing', async () => {
      const user = userEvent.setup();
      renderRequestAccess();

      // Submit empty form to trigger validation
      fireEvent.click(screen.getByRole('button', { name: /Request access/i }));

      await waitFor(() => {
        expect(screen.getByText('Institution name is required')).toBeInTheDocument();
      });

      // Type in the field
      const institutionNameInput = screen.getByLabelText(/Institution name/i);
      await user.type(institutionNameInput, 'Example Academy');

      // Error should be cleared
      await waitFor(() => {
        expect(screen.queryByText('Institution name is required')).not.toBeInTheDocument();
      });
    });

    it('does not require business telephone number', async () => {
      const user = userEvent.setup();
      (requestAccessService.submitAccessRequest as jest.Mock).mockResolvedValue({
        status: 'pending',
        message: 'Request submitted',
      });

      renderRequestAccess();

      // Fill all required fields
      await user.type(screen.getByLabelText(/Institution name/i), 'Example Academy');
      await user.selectOptions(screen.getByLabelText(/Institution type/i), 'school');
      await user.selectOptions(screen.getByLabelText(/^Country/i), 'uk');
      await user.type(screen.getByLabelText(/Full name/i), 'John Smith');
      await user.type(screen.getByLabelText(/Job title/i), 'Head of Exams');
      await user.type(screen.getByLabelText(/Work email/i), 'john@example.edu');

      // Do NOT fill telephone number

      // Submit form
      fireEvent.click(screen.getByRole('button', { name: /Request access/i }));

      // Should attempt submission (not require phone number)
      await waitFor(() => {
        expect(requestAccessService.submitAccessRequest).toHaveBeenCalled();
      });
    });
  });

  describe('Email Validation', () => {
    it('validates email format', async () => {
      renderRequestAccess();

      const submitButton = screen.getByRole('button', { name: /Request access/i });

      // Test invalid email
      await userEvent.type(screen.getByLabelText(/Work email/i), 'not-an-email');
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText('Please enter a valid work email address')).toBeInTheDocument();
      });
    });

    it('accepts valid email formats', async () => {
      const user = userEvent.setup();
      (requestAccessService.submitAccessRequest as jest.Mock).mockRejectedValue(
        new Error('Service unavailable'),
      );

      renderRequestAccess();

      // Fill all fields with valid email
      await user.type(screen.getByLabelText(/Institution name/i), 'Example Academy');
      await user.selectOptions(screen.getByLabelText(/Institution type/i), 'school');
      await user.selectOptions(screen.getByLabelText(/^Country/i), 'uk');
      await user.type(screen.getByLabelText(/Full name/i), 'John Smith');
      await user.type(screen.getByLabelText(/Job title/i), 'Head of Exams');
      await user.type(screen.getByLabelText(/Work email/i), 'john.smith@example.edu');

      fireEvent.click(screen.getByRole('button', { name: /Request access/i }));

      // Should attempt submission (email is valid)
      await waitFor(() => {
        expect(requestAccessService.submitAccessRequest).toHaveBeenCalledWith(
          expect.objectContaining({
            workEmail: 'john.smith@example.edu',
          }),
        );
      });
    });

    it('trims whitespace from email', async () => {
      const user = userEvent.setup();
      (requestAccessService.submitAccessRequest as jest.Mock).mockRejectedValue(
        new Error('Service unavailable'),
      );

      renderRequestAccess();

      await user.type(screen.getByLabelText(/Institution name/i), 'Example Academy');
      await user.selectOptions(screen.getByLabelText(/Institution type/i), 'school');
      await user.selectOptions(screen.getByLabelText(/^Country/i), 'uk');
      await user.type(screen.getByLabelText(/Full name/i), 'John Smith');
      await user.type(screen.getByLabelText(/Job title/i), 'Head of Exams');
      await user.type(screen.getByLabelText(/Work email/i), '  john@example.edu  ');

      fireEvent.click(screen.getByRole('button', { name: /Request access/i }));

      await waitFor(() => {
        expect(requestAccessService.submitAccessRequest).toHaveBeenCalledWith(
          expect.objectContaining({
            workEmail: 'john@example.edu',
          }),
        );
      });
    });
  });

  describe('Form Submission', () => {
    it('submits form with valid data', async () => {
      const user = userEvent.setup();
      (requestAccessService.submitAccessRequest as jest.Mock).mockRejectedValue(
        new Error('Service unavailable'),
      );

      renderRequestAccess();

      // Fill form
      await user.type(screen.getByLabelText(/Institution name/i), 'Example Academy');
      await user.selectOptions(screen.getByLabelText(/Institution type/i), 'university');
      await user.selectOptions(screen.getByLabelText(/^Country/i), 'uk');
      await user.type(screen.getByLabelText(/Full name/i), 'Jane Doe');
      await user.type(screen.getByLabelText(/Job title/i), 'Exam Officer');
      await user.type(screen.getByLabelText(/Work email/i), 'jane@example.edu');
      await user.type(screen.getByLabelText(/Business telephone number/i), '+44 123 456 7890');

      // Submit
      fireEvent.click(screen.getByRole('button', { name: /Request access/i }));

      await waitFor(() => {
        expect(requestAccessService.submitAccessRequest).toHaveBeenCalledWith({
          institutionName: 'Example Academy',
          institutionType: 'university',
          country: 'uk',
          fullName: 'Jane Doe',
          jobTitle: 'Exam Officer',
          workEmail: 'jane@example.edu',
          businessPhoneNumber: '+44 123 456 7890',
        });
      });
    });

    it('shows loading state during submission', async () => {
      const user = userEvent.setup();
      (requestAccessService.submitAccessRequest as jest.Mock).mockImplementation(
        () =>
          new Promise((resolve) =>
            setTimeout(() => resolve({ status: 'pending', message: 'Request submitted' }), 500),
          ),
      );

      renderRequestAccess();

      // Fill form
      await user.type(screen.getByLabelText(/Institution name/i), 'Example Academy');
      await user.selectOptions(screen.getByLabelText(/Institution type/i), 'school');
      await user.selectOptions(screen.getByLabelText(/^Country/i), 'uk');
      await user.type(screen.getByLabelText(/Full name/i), 'John Smith');
      await user.type(screen.getByLabelText(/Job title/i), 'Head of Exams');
      await user.type(screen.getByLabelText(/Work email/i), 'john@example.edu');

      // Submit
      const submitButton = screen.getByRole('button', { name: /Request access/i });
      fireEvent.click(submitButton);

      // Button should be disabled during submission
      await waitFor(() => {
        expect(submitButton).toHaveAttribute('disabled');
      });

      // Wait for submission to complete
      await waitFor(() => {
        expect(requestAccessService.submitAccessRequest).toHaveBeenCalled();
      });
    });

    it('prevents duplicate submissions', async () => {
      const user = userEvent.setup();
      (requestAccessService.submitAccessRequest as jest.Mock).mockImplementation(
        () =>
          new Promise((resolve) =>
            setTimeout(() => resolve({ status: 'pending', message: 'Request submitted' }), 500),
          ),
      );

      renderRequestAccess();

      // Fill form
      await user.type(screen.getByLabelText(/Institution name/i), 'Example Academy');
      await user.selectOptions(screen.getByLabelText(/Institution type/i), 'school');
      await user.selectOptions(screen.getByLabelText(/^Country/i), 'uk');
      await user.type(screen.getByLabelText(/Full name/i), 'John Smith');
      await user.type(screen.getByLabelText(/Job title/i), 'Head of Exams');
      await user.type(screen.getByLabelText(/Work email/i), 'john@example.edu');

      const submitButton = screen.getByRole('button', { name: /Request access/i });

      // Click submit multiple times
      fireEvent.click(submitButton);
      fireEvent.click(submitButton);
      fireEvent.click(submitButton);

      // Service should only be called once
      await waitFor(() => {
        expect(requestAccessService.submitAccessRequest).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('Service Unavailable Feedback', () => {
    it('shows service unavailable message when submission fails', async () => {
      const user = userEvent.setup();
      (requestAccessService.submitAccessRequest as jest.Mock).mockRejectedValue(
        new Error('Service unavailable'),
      );

      renderRequestAccess();

      // Fill form
      await user.type(screen.getByLabelText(/Institution name/i), 'Example Academy');
      await user.selectOptions(screen.getByLabelText(/Institution type/i), 'school');
      await user.selectOptions(screen.getByLabelText(/^Country/i), 'uk');
      await user.type(screen.getByLabelText(/Full name/i), 'John Smith');
      await user.type(screen.getByLabelText(/Job title/i), 'Head of Exams');
      await user.type(screen.getByLabelText(/Work email/i), 'john@example.edu');

      // Submit
      fireEvent.click(screen.getByRole('button', { name: /Request access/i }));

      await waitFor(() => {
        expect(screen.getByRole('status')).toBeInTheDocument();
        expect(
          screen.getByText('The access request service is not currently available'),
        ).toBeInTheDocument();
      });
    });

    it('preserves form data when service is unavailable', async () => {
      const user = userEvent.setup();
      (requestAccessService.submitAccessRequest as jest.Mock).mockRejectedValue(
        new Error('Service unavailable'),
      );

      renderRequestAccess();

      const institutionNameInput = screen.getByLabelText<HTMLInputElement>(/Institution name/i);
      const fullNameInput = screen.getByLabelText<HTMLInputElement>(/Full name/i);
      const emailInput = screen.getByLabelText<HTMLInputElement>(/Work email/i);

      // Fill form
      await user.type(institutionNameInput, 'Example Academy');
      await user.selectOptions(screen.getByLabelText(/Institution type/i), 'school');
      await user.selectOptions(screen.getByLabelText(/^Country/i), 'uk');
      await user.type(fullNameInput, 'John Smith');
      await user.type(screen.getByLabelText(/Job title/i), 'Head of Exams');
      await user.type(emailInput, 'john@example.edu');

      // Submit (will fail)
      fireEvent.click(screen.getByRole('button', { name: /Request access/i }));

      await waitFor(() => {
        expect(screen.getByRole('status')).toBeInTheDocument();
      });

      // Verify form data is preserved
      expect(institutionNameInput.value).toBe('Example Academy');
      expect(fullNameInput.value).toBe('John Smith');
      expect(emailInput.value).toBe('john@example.edu');
    });

    it('clears service unavailable message when user edits form', async () => {
      const user = userEvent.setup();
      (requestAccessService.submitAccessRequest as jest.Mock).mockRejectedValue(
        new Error('Service unavailable'),
      );

      renderRequestAccess();

      // Fill and submit form (will fail)
      await user.type(screen.getByLabelText(/Institution name/i), 'Example Academy');
      await user.selectOptions(screen.getByLabelText(/Institution type/i), 'school');
      await user.selectOptions(screen.getByLabelText(/^Country/i), 'uk');
      await user.type(screen.getByLabelText(/Full name/i), 'John Smith');
      await user.type(screen.getByLabelText(/Job title/i), 'Head of Exams');
      await user.type(screen.getByLabelText(/Work email/i), 'john@example.edu');

      fireEvent.click(screen.getByRole('button', { name: /Request access/i }));

      await waitFor(() => {
        expect(screen.getByRole('status')).toBeInTheDocument();
      });

      // Edit a field
      await user.type(screen.getByLabelText(/Institution name/i), ' University');

      // Message should be cleared
      await waitFor(() => {
        expect(screen.queryByRole('status')).not.toBeInTheDocument();
      });
    });
  });

  describe('Navigation', () => {
    it('navigates to sign in when user clicks sign in link', () => {
      renderRequestAccess();

      fireEvent.click(screen.getByRole('button', { name: /Sign in/i }));

      expect(mockNavigate).toHaveBeenCalledWith('/signin');
    });
  });

  describe('Keyboard Accessibility', () => {
    it('all form inputs are accessible via keyboard', async () => {
      const user = userEvent.setup();
      renderRequestAccess();

      // Tab through fields and verify they can be focused
      await user.tab();
      expect(screen.getByLabelText(/Institution name/i)).toHaveFocus();

      await user.tab();
      expect(screen.getByLabelText(/Institution type/i)).toHaveFocus();

      await user.tab();
      expect(screen.getByLabelText(/^Country/i)).toHaveFocus();

      await user.tab();
      expect(screen.getByLabelText(/Full name/i)).toHaveFocus();

      await user.tab();
      expect(screen.getByLabelText(/Job title/i)).toHaveFocus();

      await user.tab();
      expect(screen.getByLabelText(/Work email/i)).toHaveFocus();

      await user.tab();
      expect(screen.getByLabelText(/Business telephone number/i)).toHaveFocus();
    });

    it('submit button is accessible via keyboard', async () => {
      const user = userEvent.setup();
      renderRequestAccess();

      // Tab to submit button and press Enter
      const submitButton = screen.getByRole('button', { name: /Request access/i });
      await user.tab();
      while (document.activeElement !== submitButton) {
        await user.tab();
      }

      expect(submitButton).toHaveFocus();
    });

    it('error messages are associated with fields for screen readers', async () => {
      renderRequestAccess();

      // Submit empty form
      fireEvent.click(screen.getByRole('button', { name: /Request access/i }));

      await waitFor(() => {
        const emailInput = screen.getByLabelText(/Work email/i);
        expect(emailInput).toHaveAttribute('aria-invalid', 'true');
        expect(emailInput).toHaveAttribute('aria-describedby');
      });
    });
  });

  describe('Dropdown Functionality', () => {
    it('renders institution type dropdown with correct options', () => {
      renderRequestAccess();

      const institutionTypeSelect = screen.getByLabelText<HTMLSelectElement>(/Institution type/i);
      const options = Array.from(institutionTypeSelect.options).map((o) => o.value);

      expect(options).toContain('school');
      expect(options).toContain('college');
      expect(options).toContain('university');
      expect(options).toContain('testing-centre');
      expect(options).toContain('other');
    });

    it('renders country dropdown with correct options', () => {
      renderRequestAccess();
const countrySelect = screen.getByLabelText<HTMLSelectElement>(/^Country/i);
      
      const options = Array.from(countrySelect.options).map((o) => o.value);

      expect(options).toContain('uk');
      expect(options).toContain('us');
      expect(options).toContain('ca');
      expect(options).toContain('au');
      expect(options).toContain('nz');
      expect(options).toContain('other');
    });

    it('allows selecting dropdown options', async () => {
      const user = userEvent.setup();
      renderRequestAccess();

      const institutionTypeSelect = screen.getByLabelText(/Institution type/i);
      const countrySelect = screen.getByLabelText(/^Country/i);

      await user.selectOptions(institutionTypeSelect, 'university');
      await user.selectOptions(countrySelect, 'ca');

      expect((institutionTypeSelect as HTMLSelectElement).value).toBe('university');
      expect((countrySelect as HTMLSelectElement).value).toBe('ca');
    });
  });
});
