// What the page's figures share: the color of each thing.

import type { Theme } from '../../ui/theme';
import type { Liquid } from './model';

/** One color, one meaning, everywhere on the page. Air is the green one; hands and wood and metal use the theme's ink. */
export const liquidColor = (t: Theme): Record<Liquid, string> => ({ mercury: t.text2, alcohol: t.series[7], water: t.series[0] });
export const airColor = (t: Theme) => t.series[2];
