import {mountSkeu} from 'astryx-skeuomorphic';
import type {Look} from 'astryx-skeuomorphic';
import type {DefinedTheme} from '@astryxdesign/core/theme';

import type {StageTheme} from '../templateThemes';

interface Parts {
  theme: DefinedTheme;
  look: Look;
}

// The third import of each is its CSS and the fourth its fonts.
const PARTS = {
  bakery: async (): Promise<Parts> => {
    const [{bakeryTheme}, {bakery}] = await Promise.all([
      import('astryx-skeuomorphic/themes/bakery'),
      import('astryx-skeuomorphic/looks/bakery'),
      import('astryx-skeuomorphic/themes/bakery.css'),
      import('astryx-skeuomorphic/themes/bakery.fonts.css'),
    ]);
    return {theme: bakeryTheme, look: bakery};
  },
  bubble: async (): Promise<Parts> => {
    const [{bubbleTheme}, {bubble}] = await Promise.all([
      import('astryx-skeuomorphic/themes/bubble'),
      import('astryx-skeuomorphic/looks/bubble'),
      import('astryx-skeuomorphic/themes/bubble.css'),
      import('astryx-skeuomorphic/themes/bubble.fonts.css'),
    ]);
    return {theme: bubbleTheme, look: bubble};
  },
  butter: async (): Promise<Parts> => {
    const [{butterTheme}, {butter}] = await Promise.all([
      import('astryx-skeuomorphic/themes/butter'),
      import('astryx-skeuomorphic/looks/butter'),
      import('astryx-skeuomorphic/themes/butter.css'),
      import('astryx-skeuomorphic/themes/butter.fonts.css'),
    ]);
    return {theme: butterTheme, look: butter};
  },
  cardstock: async (): Promise<Parts> => {
    const [{cardstockTheme}, {cardstock}] = await Promise.all([
      import('astryx-skeuomorphic/themes/cardstock'),
      import('astryx-skeuomorphic/looks/cardstock'),
      import('astryx-skeuomorphic/themes/cardstock.css'),
      import('astryx-skeuomorphic/themes/cardstock.fonts.css'),
    ]);
    return {theme: cardstockTheme, look: cardstock};
  },
  clouds: async (): Promise<Parts> => {
    const [{cloudsTheme}, {clouds}] = await Promise.all([
      import('astryx-skeuomorphic/themes/clouds'),
      import('astryx-skeuomorphic/looks/clouds'),
      import('astryx-skeuomorphic/themes/clouds.css'),
      import('astryx-skeuomorphic/themes/clouds.fonts.css'),
    ]);
    return {theme: cloudsTheme, look: clouds};
  },
  holiday: async (): Promise<Parts> => {
    const [{holidayTheme}, {holiday}] = await Promise.all([
      import('astryx-skeuomorphic/themes/holiday'),
      import('astryx-skeuomorphic/looks/holiday'),
      import('astryx-skeuomorphic/themes/holiday.css'),
      import('astryx-skeuomorphic/themes/holiday.fonts.css'),
    ]);
    return {theme: holidayTheme, look: holiday};
  },
  neon: async (): Promise<Parts> => {
    const [{neonTheme}, {neon}] = await Promise.all([
      import('astryx-skeuomorphic/themes/neon'),
      import('astryx-skeuomorphic/looks/neon'),
      import('astryx-skeuomorphic/themes/neon.css'),
      import('astryx-skeuomorphic/themes/neon.fonts.css'),
    ]);
    return {theme: neonTheme, look: neon};
  },
  pottery: async (): Promise<Parts> => {
    const [{potteryTheme}, {pottery}] = await Promise.all([
      import('astryx-skeuomorphic/themes/pottery'),
      import('astryx-skeuomorphic/looks/pottery'),
      import('astryx-skeuomorphic/themes/pottery.css'),
      import('astryx-skeuomorphic/themes/pottery.fonts.css'),
    ]);
    return {theme: potteryTheme, look: pottery};
  },
};

export type SkeuomorphicId = keyof typeof PARTS;

/** Each of these is a theme, and a look that draws its material behind the page with WebGL. */
export async function loadSkeuomorphic(id: SkeuomorphicId): Promise<StageTheme> {
  const {theme, look} = await PARTS[id]();
  return {theme, draw: root => mountSkeu(root, {look}), onlyMode: id === 'neon' ? 'dark' : undefined};
}
