import { render, screen, fireEvent } from '@testing-library/react';
import { Dropdown } from '@components/common/Dropdown';

const OPTIONS = [
  { label: 'University', value: 'University' },
  { label: 'College', value: 'College' },
];

describe('Dropdown', () => {
  it('associates label with select and renders placeholder and options', () => {
    render(
      <Dropdown
        name="institutionType"
        label="Institution type"
        placeholder="Select type"
        options={OPTIONS}
        required
      />
    );

    const select = screen.getByLabelText(/institution type/i);
    expect(select).toBeRequired();
    expect(screen.getByRole('option', { name: 'Select type' })).toBeDisabled();
    expect(screen.getByRole('option', { name: 'University' })).toBeInTheDocument();
  });

  it('calls onChange with selected value', () => {
    const onChange = jest.fn();
    render(
      <Dropdown
        name="institutionType"
        label="Institution type"
        options={OPTIONS}
        value=""
        onChange={onChange}
      />
    );

    fireEvent.change(screen.getByLabelText(/institution type/i), {
      target: { value: 'University' },
    });
    expect(onChange).toHaveBeenCalledWith('University');
  });

  it('renders error with role="alert" and aria attributes', () => {
    render(
      <Dropdown
        name="institutionType"
        label="Institution type"
        options={OPTIONS}
        error="Institution type is required"
      />
    );

    const select = screen.getByLabelText(/institution type/i);
    expect(select).toHaveAttribute('aria-invalid', 'true');
    expect(select).toHaveAttribute('aria-describedby', 'institutionType-error');
    expect(screen.getByRole('alert')).toHaveTextContent('Institution type is required');
  });

  it('renders helperText when no error is present and supports disabled state', () => {
    render(
      <Dropdown
        name="institutionType"
        label="Institution type"
        options={OPTIONS}
        helperText="Choose your primary category"
        disabled
      />
    );

    const select = screen.getByLabelText(/institution type/i);
    expect(select).toBeDisabled();
    expect(select).toHaveAttribute('aria-describedby', 'institutionType-helper');
    expect(screen.getByText('Choose your primary category')).toBeInTheDocument();
  });
});
