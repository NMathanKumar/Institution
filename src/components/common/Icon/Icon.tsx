import type { CSSProperties } from 'react';
import {
  ICON_SUITE_COLORS,
  resolveMaterialSymbolName,
  type IconName,
  type IconTone,
  type IconVariant,
} from './iconRegistry';

export interface IconProps {
  /** Semantic suite icon name or exact Material Symbols Rounded glyph name. */
  name: IconName;
  /** Icon width/height/font-size in px (number) or valid CSS length (string). Defaults to 20. */
  size?: number | string;
  /** Explicit CSS color override. Takes precedence over tone. */
  color?: string;
  /** Scoped design-system tone ('inherit' preserves parent currentColor). Defaults to 'inherit'. */
  tone?: IconTone;
  /** Material Symbols FILL axis variant. Defaults to 'outlined' (FILL=0). */
  variant?: IconVariant;
  /** Accessible label for standalone/meaningful icons; omit for decorative icons (aria-hidden). */
  label?: string;
  /** Optional className appended alongside 'material-symbols-rounded'. */
  className?: string;
  /** Optional inline styles merged after base icon sizing/font-variation defaults. */
  style?: CSSProperties;
  /** Optional test ID hook for tests. */
  'data-testid'?: string;
}

function resolveColor(color: string | undefined, tone: IconTone): string | undefined {
  if (color) {
    return color;
  }
  if (tone === 'primary') {
    return ICON_SUITE_COLORS.primary;
  }
  if (tone === 'secondary') {
    return ICON_SUITE_COLORS.secondary;
  }
  return undefined;
}

function toNumericOpticalSize(size: number | string): number {
  if (typeof size === 'number' && Number.isFinite(size)) {
    return Math.min(48, Math.max(20, Math.round(size)));
  }
  const parsed = typeof size === 'string' ? parseFloat(size) : NaN;
  if (Number.isFinite(parsed)) {
    return Math.min(48, Math.max(20, Math.round(parsed)));
  }
  return 24;
}

/**
 * Reusable Material Symbols Rounded icon component implementing the IDP English Test Icon Suite.
 */
export const Icon: React.FC<IconProps> = ({
  name,
  size = 20,
  color,
  tone = 'inherit',
  variant = 'outlined',
  label,
  className = '',
  style,
  'data-testid': dataTestId,
}) => {
  const glyph = resolveMaterialSymbolName(name);
  const dimension = typeof size === 'number' ? `${size}px` : size;
  const fill = variant === 'filled' ? 1 : 0;
  const opsz = toNumericOpticalSize(size);
  const resolvedColor = resolveColor(color, tone);
  const trimmedLabel = label?.trim();

  const mergedStyle: CSSProperties = {
    fontSize: dimension,
    width: dimension,
    height: dimension,
    ...(resolvedColor ? { color: resolvedColor } : {}),
    fontVariationSettings: `'FILL' ${fill}, 'wght' 400, 'GRAD' 0, 'opsz' ${opsz}`,
    ...style,
  };

  return (
    <span
      className={className ? `material-symbols-rounded ${className}` : 'material-symbols-rounded'}
      style={mergedStyle}
      data-icon={glyph}
      data-variant={variant}
      data-testid={dataTestId}
      role={trimmedLabel ? 'img' : undefined}
      aria-label={trimmedLabel || undefined}
      aria-hidden={trimmedLabel ? undefined : 'true'}
    >
      {glyph}
    </span>
  );
};

export default Icon;
