import type {DefinedTheme} from '@astryxdesign/core/theme';
import type {Look, Skeu} from 'astryx-skeuomorphic';

import {astryxTheme} from './astryxTheme.js';
import type {SkeuomorphicId} from './themes/skeuomorphic';

/** `own` is the theme a template is made for. Those with no group are Astryx's. */
export const THEMES = [
  {id: 'own', label: 'Original'},
  {id: 'neutral', label: 'Neutral'},
  {id: 'butter', label: 'Butter'},
  {id: 'chocolate', label: 'Chocolate'},
  {id: 'matcha', label: 'Matcha'},
  {id: 'stone', label: 'Stone'},
  {id: 'gothic', label: 'Gothic (dark only)'},
  {id: 'y2k', label: 'Y2K'},
  {id: 'skeu-bakery', label: 'Bakery', group: 'Skeuomorphic'},
  {id: 'skeu-bubble', label: 'Bubble', group: 'Skeuomorphic'},
  {id: 'skeu-butter', label: 'Butter in wax paper', group: 'Skeuomorphic'},
  {id: 'skeu-cardstock', label: 'Cardstock', group: 'Skeuomorphic'},
  {id: 'skeu-clouds', label: 'Clouds', group: 'Skeuomorphic'},
  {id: 'skeu-holiday', label: 'Holiday', group: 'Skeuomorphic'},
  {id: 'skeu-neon', label: 'Neon (dark only)', group: 'Skeuomorphic'},
  {id: 'skeu-pottery', label: 'Pottery', group: 'Skeuomorphic'},
] as const;

export type ThemeId = (typeof THEMES)[number]['id'];

export const isThemeId = (value: unknown): value is ThemeId =>
  THEMES.some(theme => theme.id === value);

export interface StageTheme {
  theme: DefinedTheme;
  /** Set when the theme looks the same in light and dark. */
  onlyMode?: 'light' | 'dark';
  /** Set for the themes that draw their material: what draws it, and how. */
  Skeu?: typeof Skeu;
  look?: Look;
}

/**
 * The theme the gallery shows a template in. A template not listed here is shown
 * in the gallery's own theme. This is only for the demo: a template sets none of
 * these colors itself, so in an app it takes the look of the app's theme.
 */
const TEMPLATE_THEMES: Record<string, () => Promise<{default: DefinedTheme}>> = {
  'habit-streak-tracker': () => import('./themes/habitStreakTracker'),
  'recipe-cook-mode': () => import('./themes/recipeCookMode'),
};

// Nothing is fetched until a theme is chosen.
const ASTRYX_THEMES: Record<Exclude<ThemeId, 'own' | `skeu-${string}`>, () => Promise<StageTheme>> = {
  neutral: async () => ({theme: (await import('./themes/astryx/neutral')).neutralTheme}),
  butter: async () => ({theme: (await import('./themes/astryx/butter')).butterTheme}),
  chocolate: async () => ({theme: (await import('./themes/astryx/chocolate')).chocolateTheme}),
  matcha: async () => ({theme: (await import('./themes/astryx/matcha')).matchaTheme}),
  stone: async () => ({theme: (await import('./themes/astryx/stone')).stoneTheme}),
  gothic: async () => ({
    theme: (await import('./themes/astryx/gothic')).gothicTheme,
    onlyMode: 'dark',
  }),
  y2k: async () => ({theme: (await import('./themes/astryx/y2k')).y2kTheme}),
};

const isSkeuomorphic = (id: ThemeId): id is `skeu-${SkeuomorphicId}` => id.startsWith('skeu-');

export async function loadTheme(templateId: string, themeId: ThemeId): Promise<StageTheme> {
  if (isSkeuomorphic(themeId)) {
    const {loadSkeuomorphic} = await import('./themes/skeuomorphic');
    return loadSkeuomorphic(themeId.slice('skeu-'.length) as SkeuomorphicId);
  }
  if (themeId !== 'own') return ASTRYX_THEMES[themeId]();
  if (!Object.hasOwn(TEMPLATE_THEMES, templateId)) return {theme: astryxTheme};
  return {theme: (await TEMPLATE_THEMES[templateId]()).default};
}
