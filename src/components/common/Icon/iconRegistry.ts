/**
 * IDP English Test Icon Suite Registry
 * Maps semantic domain names and interface identifiers to exact Material Symbols Rounded glyphs.
 */

export const ICON_SUITE_COLORS = {
  primary: '#333F48',
  secondary: '#525C63',
  divider: '#D6D9DA',
} as const;

export const ICON_SUITE_TYPOGRAPHY = {
  fontFamily: "'Public Sans', sans-serif",
  iconFamily: "'Material Symbols Rounded'",
} as const;

/** Domain-specific icon mappings from the IDP English Test Icon Suite specification. */
export const IDP_SEMANTIC_ICON_MAP = {
  // English language skills (Listening uses approved audio glyph 'volume_up')
  listening: 'volume_up',
  speaking: 'mic',
  reading: 'menu_book',
  writing: 'edit',

  // Test journey
  purchase_test: 'calendar_month',
  practice_test: 'assignment',
  test_results: 'bar_chart',
  test_duration: 'schedule',

  // Navigation and support
  my_account: 'person',
  support: 'chat_bubble',

  // Security
  secure_testing: 'verified_user',
  identity_verification: 'fingerprint',

  // Validity and recognition
  verified_results: 'verified',
  global_recognition: 'language',
  fair_assessment: 'balance',
} as const;

/** Interface icons defined in the IDP English Test Icon Suite specification. */
export const IDP_INTERFACE_ICONS = [
  'arrow_back',
  'arrow_forward',
  'chevron_left',
  'chevron_right',
  'close',
  'check',
  'info',
  'visibility',
  'play_arrow',
  'stop_circle',
  'volume_up',
  'timer',
  'download',
  'description',
  'laptop_mac',
  'stacks',
] as const;

export const LEGACY_ICON_ALIASES = {
  layers: 'stacks',
} as const satisfies Record<string, MaterialSymbolIconName>;

export type SemanticIconName = keyof typeof IDP_SEMANTIC_ICON_MAP;
export type SemanticMaterialSymbolName = (typeof IDP_SEMANTIC_ICON_MAP)[SemanticIconName];
export type InterfaceIconName = (typeof IDP_INTERFACE_ICONS)[number];
export type MaterialSymbolIconName = SemanticMaterialSymbolName | InterfaceIconName;
export type LegacyIconAliasName = keyof typeof LEGACY_ICON_ALIASES;
export type IconName = SemanticIconName | MaterialSymbolIconName | LegacyIconAliasName;

export type IconVariant = 'outlined' | 'filled';
export type IconTone = 'inherit' | 'primary' | 'secondary';

/** Centralised default fill variants where the Figma spec mandates filled glyphs. */
export const IDP_DEFAULT_ICON_VARIANTS: Partial<Record<MaterialSymbolIconName, IconVariant>> = {
  play_arrow: 'filled',
  stop_circle: 'filled',
};

export const ICON_SUITE_METRICS = {
  iconSize: 32,
  defaultOpticalSize: 24,
} as const;

/** Resolves either a semantic suite key, legacy alias, or direct Material Symbols glyph name to its ligature. */
export function resolveMaterialSymbolName(name: IconName): MaterialSymbolIconName {
  if (name in IDP_SEMANTIC_ICON_MAP) {
    return IDP_SEMANTIC_ICON_MAP[name as SemanticIconName];
  }
  if (name in LEGACY_ICON_ALIASES) {
    return LEGACY_ICON_ALIASES[name as LegacyIconAliasName];
  }
  return name as MaterialSymbolIconName;
}

/** Resolves the default Material Symbols FILL variant for an icon identifier. */
export function resolveDefaultIconVariant(name: IconName): IconVariant {
  const glyph = resolveMaterialSymbolName(name);
  return IDP_DEFAULT_ICON_VARIANTS[glyph] ?? 'outlined';
}
