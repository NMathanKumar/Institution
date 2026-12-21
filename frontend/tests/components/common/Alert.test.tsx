import { render, screen, fireEvent } from '@testing-library/react';
import { Alert } from '@components/common/Alert';

describe('Alert', () => {
  it('renders message content and optional title', () => {
    render(<Alert title="Notice">Alert message</Alert>);
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('Notice');
    expect(screen.getByText('Alert message')).toBeInTheDocument();
  });

  it('has role="alert" for error/warning and role="status" for info/success', () => {
    const { rerender } = render(<Alert variant="error">Error</Alert>);
    expect(screen.getByTestId('alert-error')).toHaveAttribute('role', 'alert');

    rerender(<Alert variant="warning">Warning</Alert>);
    expect(screen.getByTestId('alert-warning')).toHaveAttribute('role', 'alert');

    rerender(<Alert variant="info">Info</Alert>);
    expect(screen.getByTestId('alert-info')).toHaveAttribute('role', 'status');

    rerender(<Alert variant="success">Success</Alert>);
    expect(screen.getByTestId('alert-success')).toHaveAttribute('role', 'status');
  });

  it('supports close button and closeable={false}', () => {
    const onClose = jest.fn();
    const { rerender } = render(<Alert onClose={onClose}>Alert</Alert>);
    fireEvent.click(screen.getByLabelText('Close alert'));
    expect(onClose).toHaveBeenCalledTimes(1);

    rerender(<Alert closeable={false}>Alert</Alert>);
    expect(screen.queryByLabelText('Close alert')).not.toBeInTheDocument();
  });

  it('renders JSX children cleanly', () => {
    render(
      <Alert variant="info">
        <span>Custom content</span>
      </Alert>
    );
    expect(screen.getByText('Custom content')).toBeInTheDocument();
  });
});
