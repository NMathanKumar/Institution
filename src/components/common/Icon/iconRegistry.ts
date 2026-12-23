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
  // English language skills
  listening: 'headphones',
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
  'layers',
] as const;

export type SemanticIconName = keyof typeof IDP_SEMANTIC_ICON_MAP;
export type SemanticMaterialSymbolName = (typeof IDP_SEMANTIC_ICON_MAP)[SemanticIconName];
export type InterfaceIconName = (typeof IDP_INTERFACE_ICONS)[number];
export type MaterialSymbolIconName = SemanticMaterialSymbolName | InterfaceIconName;
export type IconName = SemanticIconName | MaterialSymbolIconName;

export type IconVariant = 'outlined' | 'filled';
export type IconTone = 'inherit' | 'primary' | 'secondary';

/** Resolves either a semantic suite key or a direct Material Symbols glyph name to its ligature. */
export function resolveMaterialSymbolName(name: IconName): MaterialSymbolIconName {
  if (name in IDP_SEMANTIC_ICON_MAP) {
    return IDP_SEMANTIC_ICON_MAP[name as SemanticIconName];
  }
  return name as MaterialSymbolIconName;
}
