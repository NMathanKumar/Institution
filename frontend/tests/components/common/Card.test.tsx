import { render, screen } from '@testing-library/react';
import { Card } from '@components/common/Card';

describe('Card', () => {
  it('renders children', () => {
    render(<Card>Card content</Card>);
    expect(screen.getByText('Card content')).toBeInTheDocument();
  });

  it('renders title when provided', () => {
    render(<Card title="Card Title">Content</Card>);
    expect(screen.getByText('Card Title')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('Card Title');
  });

  it('renders footer when provided', () => {
    render(<Card footer={<button type="button">Action</button>}>Content</Card>);
    expect(screen.getByRole('button', { name: 'Action' })).toBeInTheDocument();
  });

  it('applies border by default and removes it when bordered={false}', () => {
    const { container, rerender } = render(<Card>Content</Card>);
    expect((container.firstChild as HTMLElement).className).toMatch(/border/);

    rerender(<Card bordered={false}>Content</Card>);
    expect((container.firstChild as HTMLElement).className).not.toMatch(/border/);
  });

  it('applies shadow and padding variants and forwards className', () => {
    const { container } = render(
      <Card shadow="md" padding="lg" className="custom-class">
        Content
      </Card>
    );
    const card = container.firstChild as HTMLElement;
    expect(card.className).toMatch(/shadow-md/);
    expect(card.className).toMatch(/p-6/);
    expect(card).toHaveClass('custom-class');
  });
});
