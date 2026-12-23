import type { CSSProperties } from 'react';
import {
  ICON_SUITE_COLORS,
  ICON_SUITE_METRICS,
  resolveDefaultIconVariant,
  resolveMaterialSymbolName,
  type IconName,
  type IconTone,
  type IconVariant,
} from './iconRegistry';

export interface IconProps {
  /** Semantic suite icon name or exact Material Symbols Rounded glyph name. */
  name: IconName;
  /** Icon width/height/font-size in px (number) or valid CSS length (string). Defaults to 32. */
  size?: number | string;
  /** Explicit CSS color override. Takes precedence over tone. */
  color?: string;
  /** Scoped design-system tone ('primary' = #333F48, 'secondary' = #525C63, 'inherit' = currentColor). Defaults to 'primary'. */
  tone?: IconTone;
  /** Material Symbols FILL axis variant. Defaults per registry ('filled' for Play/Stop, 'outlined' otherwise). */
  variant?: IconVariant;
  /** Material Symbols optical size axis (20-48). Defaults to 24 per Figma specification. */
  opticalSize?: number;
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

function normalizeOpticalSize(opticalSize: number): number {
  if (Number.isFinite(opticalSize)) {
    return Math.min(48, Math.max(20, Math.round(opticalSize)));
  }
  return ICON_SUITE_METRICS.defaultOpticalSize;
}

/**
 * Reusable Material Symbols Rounded icon component implementing the IDP English Test Icon Suite.
 */
export const Icon: React.FC<IconProps> = ({
  name,
  size = ICON_SUITE_METRICS.iconSize,
  color,
  tone = 'primary',
  variant,
  opticalSize = ICON_SUITE_METRICS.defaultOpticalSize,
  label,
  className = '',
  style,
  'data-testid': dataTestId,
}) => {
  const glyph = resolveMaterialSymbolName(name);
  const resolvedVariant = variant ?? resolveDefaultIconVariant(name);
  const dimension = typeof size === 'number' ? `${size}px` : size;
  const fill = resolvedVariant === 'filled' ? 1 : 0;
  const opsz = normalizeOpticalSize(opticalSize);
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
      data-variant={resolvedVariant}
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
