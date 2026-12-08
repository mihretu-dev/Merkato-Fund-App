/**
 * Merkato Fund — Design System Barrel
 *
 * Exports palette tokens and theme hook cleanly without circular dependencies.
 */

export {
  colors,
  spacing,
  radii,
  fontFamilies,
  typography,
  layout,
} from './palette';
export { useTheme } from './useTheme';
export type { ThemePreference } from './useTheme';
