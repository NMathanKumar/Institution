import { render, screen } from '@testing-library/react';
import {
  Icon,
  ICON_SUITE_COLORS,
  ICON_SUITE_TYPOGRAPHY,
  IDP_INTERFACE_ICONS,
  IDP_SEMANTIC_ICON_MAP,
  resolveDefaultIconVariant,
  resolveMaterialSymbolName,
  type IconName,
} from '@components/common/Icon';

describe('Icon component (IDP English Test Icon Suite)', () => {
  it('exposes the scoped design tokens without altering global styles', () => {
    expect(ICON_SUITE_COLORS).toEqual({
      primary: '#333F48',
      secondary: '#525C63',
      divider: '#D6D9DA',
    });
    expect(ICON_SUITE_TYPOGRAPHY).toEqual({
      fontFamily: "'Public Sans', sans-serif",
      iconFamily: "'Material Symbols Rounded'",
    });
    expect(Object.values(IDP_SEMANTIC_ICON_MAP)).not.toContain('headphones');
  });

  it.each([
    ['listening', 'volume_up'],
    ['speaking', 'mic'],
    ['reading', 'menu_book'],
    ['writing', 'edit'],
    ['purchase_test', 'calendar_month'],
    ['practice_test', 'assignment'],
    ['test_results', 'bar_chart'],
    ['test_duration', 'schedule'],
    ['my_account', 'person'],
    ['support', 'chat_bubble'],
    ['secure_testing', 'verified_user'],
    ['identity_verification', 'fingerprint'],
    ['verified_results', 'verified'],
    ['global_recognition', 'language'],
    ['fair_assessment', 'balance'],
  ] as const)('maps semantic icon "%s" to Material Symbols Rounded "%s"', (semanticName, expectedGlyph) => {
    expect(IDP_SEMANTIC_ICON_MAP[semanticName]).toBe(expectedGlyph);
    expect(resolveMaterialSymbolName(semanticName)).toBe(expectedGlyph);

    render(<Icon name={semanticName} data-testid="test-icon" />);
    const el = screen.getByTestId('test-icon');
    expect(el).toHaveClass('material-symbols-rounded');
    expect(el).toHaveTextContent(expectedGlyph);
    expect(el).toHaveAttribute('data-icon', expectedGlyph);
  });

  it.each(IDP_INTERFACE_ICONS)('renders interface icon "%s" with exact glyph name', (glyph) => {
    render(<Icon name={glyph} data-testid={`iface-${glyph}`} />);
    const el = screen.getByTestId(`iface-${glyph}`);
    expect(el).toHaveClass('material-symbols-rounded');
    expect(el).toHaveTextContent(glyph);
    expect(el).toHaveAttribute('data-icon', glyph);
  });

  it('resolves legacy alias "layers" to "stacks"', () => {
    expect(resolveMaterialSymbolName('layers')).toBe('stacks');
    render(<Icon name="layers" data-testid="layers-alias" />);
    const el = screen.getByTestId('layers-alias');
    expect(el).toHaveAttribute('data-icon', 'stacks');
    expect(el).toHaveTextContent('stacks');
  });

  it('uses Figma defaults of 32px, #333F48 primary color, and optical size 24', () => {
    render(<Icon name="listening" data-testid="default-icon" />);
    const el = screen.getByTestId('default-icon');
    expect(el).toHaveStyle({ fontSize: '32px', width: '32px', height: '32px', color: '#333F48' });
    expect(el.style.fontVariationSettings).toContain("'FILL' 0");
    expect(el.style.fontVariationSettings).toContain("'wght' 400");
    expect(el.style.fontVariationSettings).toContain("'GRAD' 0");
    expect(el.style.fontVariationSettings).toContain("'opsz' 24");
  });

  it('supports configurable numeric and string sizes', () => {
    const { rerender } = render(<Icon name="listening" size={24} data-testid="sized-icon" />);
    let el = screen.getByTestId('sized-icon');
    expect(el).toHaveStyle({ fontSize: '24px', width: '24px', height: '24px' });

    rerender(<Icon name="listening" size="1.5rem" data-testid="sized-icon" />);
    el = screen.getByTestId('sized-icon');
    expect(el).toHaveStyle({ fontSize: '1.5rem', width: '1.5rem', height: '1.5rem' });
  });

  it('supports inherit tone, secondary tone, and explicit color overrides', () => {
    const { rerender } = render(<Icon name="verified_results" tone="inherit" data-testid="colored-icon" />);
    let el = screen.getByTestId('colored-icon');
    expect(el.style.color).toBe('');

    rerender(<Icon name="verified_results" tone="primary" data-testid="colored-icon" />);
    el = screen.getByTestId('colored-icon');
    expect(el).toHaveStyle({ color: '#333F48' });

    rerender(<Icon name="verified_results" tone="secondary" data-testid="colored-icon" />);
    el = screen.getByTestId('colored-icon');
    expect(el).toHaveStyle({ color: '#525C63' });

    rerender(
      <Icon
        name="verified_results"
        tone="secondary"
        color="rgb(235, 121, 0)"
        data-testid="colored-icon"
      />
    );
    el = screen.getByTestId('colored-icon');
    expect(el).toHaveStyle({ color: 'rgb(235, 121, 0)' });
  });

  it('defaults Play and Stop to filled variants while keeping other icons outlined unless overridden', () => {
    expect(resolveDefaultIconVariant('play_arrow')).toBe('filled');
    expect(resolveDefaultIconVariant('stop_circle')).toBe('filled');
    expect(resolveDefaultIconVariant('check')).toBe('outlined');

    const { rerender } = render(<Icon name="play_arrow" data-testid="variant-icon" />);
    let el = screen.getByTestId('variant-icon');
    expect(el).toHaveAttribute('data-variant', 'filled');
    expect(el.style.fontVariationSettings).toContain("'FILL' 1");

    rerender(<Icon name="stop_circle" data-testid="variant-icon" />);
    el = screen.getByTestId('variant-icon');
    expect(el).toHaveAttribute('data-variant', 'filled');
    expect(el.style.fontVariationSettings).toContain("'FILL' 1");

    rerender(<Icon name="play_arrow" variant="outlined" data-testid="variant-icon" />);
    el = screen.getByTestId('variant-icon');
    expect(el).toHaveAttribute('data-variant', 'outlined');
    expect(el.style.fontVariationSettings).toContain("'FILL' 0");

    rerender(<Icon name="check" variant="filled" data-testid="variant-icon" />);
    el = screen.getByTestId('variant-icon');
    expect(el).toHaveAttribute('data-variant', 'filled');
    expect(el.style.fontVariationSettings).toContain("'FILL' 1");
  });

  it('sets aria-hidden when decorative and role=img + aria-label when label is provided', () => {
    const { rerender } = render(<Icon name="info" data-testid="a11y-icon" />);
    let el = screen.getByTestId('a11y-icon');
    expect(el).toHaveAttribute('aria-hidden', 'true');
    expect(el).not.toHaveAttribute('role');
    expect(el).not.toHaveAttribute('aria-label');

    rerender(<Icon name="info" label="More information" data-testid="a11y-icon" />);
    el = screen.getByTestId('a11y-icon');
    expect(el).toHaveAttribute('role', 'img');
    expect(el).toHaveAttribute('aria-label', 'More information');
    expect(el).not.toHaveAttribute('aria-hidden');

    rerender(<Icon name={'  ' as unknown as IconName} label="   " data-testid="a11y-icon" />);
    el = screen.getByTestId('a11y-icon');
    expect(el).toHaveAttribute('aria-hidden', 'true');
  });
});
