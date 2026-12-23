// Three liquids in glass tubes, each marked 0 in melting ice and 100 in boiling water, with even degrees between.
//
// The state of the tub is given by today's scale (T, degrees Celsius), which the figures don't show until the page has earned it.
// - Mercury is taken to follow T. Real mercury in glass is off by a tenth of a degree or so in the middle.
// - Water: its density (Kell 1975) in a tube of glass that itself expands by GLASS per degree.
// - Alcohol: a smooth curve set to read 44 halfway, as in Chang (2004, p. 58).

export type Liquid = 'mercury' | 'alcohol' | 'water';
export const LIQUIDS: Liquid[] = ['mercury', 'alcohol', 'water'];

/** Cubic expansion of ordinary glass per degree: our choice, in the range of old thermometer glass. */
export const GLASS = 2.7e-5;

/** Density of liquid water at atmospheric pressure, kg per cubic metre (Kell 1975). */
export const waterDensity = (T: number) =>
  (999.83952 + T * (16.945176 + T * (-7.9870401e-3 + T * (-46.170461e-6 + T * (105.56302e-9 - T * 280.54253e-12))))) / (1 + 16.87985e-3 * T);

const waterColumn = (T: number) => 1 / waterDensity(T) / (1 + GLASS * T);
const W0 = waterColumn(0), W100 = waterColumn(100);

/** What each thermometer reads in a tub at T. */
export function reading(liquid: Liquid, T: number): number {
  if (liquid === 'mercury') return T;
  if (liquid === 'alcohol') return 0.77 * T + 0.0023 * T * T;
  return (100 * (waterColumn(T) - W0)) / (W100 - W0);
}

/** The same, for thermometers marked in two other tubs, at lo and hi, instead of ice and boiling water. */
export function readingBetween(liquid: Liquid, T: number, lo: number, hi: number): number {
  const a = reading(liquid, lo), b = reading(liquid, hi);
  return lo + ((hi - lo) * (reading(liquid, T) - a)) / (b - a);
}

/** How far apart the thermometers get from the trusted one, at worst: in the tubs between the marks, and in all of them from 0 to 100. */
export function strays(trust: Liquid, lo: number, hi: number): { between: number; anywhere: number } {
  let between = 0, anywhere = 0;
  for (let T = 0; T <= 100; T++) {
    const right = readingBetween(trust, T, lo, hi), d = Math.max(...LIQUIDS.map((l) => Math.abs(readingBetween(l, T, lo, hi) - right)));
    anywhere = Math.max(anywhere, d); if (T >= lo && T <= hi) between = Math.max(between, d);
  }
  return { between, anywhere };
}

/** Chang (2004), p. 58: what each reads in the same tubs. */
export const CHANG: Record<Liquid, number>[] = [
  { mercury: 25, alcohol: 22, water: 5 }, { mercury: 50, alcohol: 44, water: 26 }, { mercury: 75, alcohol: 70, water: 57 },
];

// ---- hands

export type Feel = 'cold' | 'warm' | 'nothing';
/** What a hand used to one mixture reports about another. Parts of hot water in ten. */
export const feels = (usedTo: number, bowl: number): Feel => (bowl > usedTo ? 'warm' : bowl < usedTo ? 'cold' : 'nothing');
export const SOAKED = { left: 3, right: 7 };

// ---- De Luc's mixtures

/** De Luc (1772), from Chang (2004), p. 64: readings in equal parts of ice-cold and boiling water, on a scale of 80 degrees. */
export const DE_LUC: { name: string; reads80: number; liquid?: Liquid }[] = [
  { name: 'mercury', reads80: 38.6, liquid: 'mercury' }, { name: 'olive oil', reads80: 37.8 }, { name: 'camomile oil', reads80: 37.2 },
  { name: 'thyme oil', reads80: 37.0 }, { name: 'salt water', reads80: 34.9 }, { name: 'alcohol', reads80: 33.7, liquid: 'alcohol' },
  { name: 'water', reads80: 19.2, liquid: 'water' },
];
/** On the 100-degree scale. */
export const deLuc100 = (reads80: number) => reads80 * 1.25;

/** Where equal parts at 0 and 100 should end up, if warming water by a degree takes `more` (a fraction) more heat near boiling than near
 * freezing, changing evenly between. With none, 50. */
export function mixture(more: number): number {
  if (Math.abs(more) < 1e-9) return 50;
  // Heat to reach T is T + more T^2 / 200; each half has the average of none and all of it
  const half = (100 + 50 * more) / 2, a = more / 200;
  return (-1 + Math.sqrt(1 + 4 * a * half)) / (2 * a);
}
/** The liquid whose reading comes closest. */
export const closest = (more: number) =>
  DE_LUC.reduce((best, d) => (Math.abs(deLuc100(d.reads80) - mixture(more)) < Math.abs(deLuc100(best.reads80) - mixture(more)) ? d : best));

// ---- Regnault's comparisons (1847), from Chang (2004), pp. 80 to 82: reading of the first air thermometer, and how far another differs

export const GLASSES: { name: string; points: [number, number][] }[] = [
  { name: 'crystal', points: [[100, 100], [150, 150.4], [200, 201.25], [250, 253], [300, 305.72], [350, 360.5]] },
  { name: 'green glass', points: [[100, 100], [150, 150.3], [200, 200.8], [250, 251.85]] },
  { name: 'Swedish glass', points: [[100, 100], [150, 150.15], [200, 200.5], [250, 251.44]] },
  { name: 'ordinary glass', points: [[100, 100], [150, 149.8], [200, 199.7], [250, 250.05], [300, 301.08], [350, 354]] },
];
export const THIN_AIR: [number, number][] = [[95.57, 95.57], [155.99, 155.82], [212.25, 212.27], [239.17, 239.21], [281.07, 280.85], [339.68, 339.39]];
export const OTHER_GAS: [number, number][] = [[97.56, 97.56], [137.24, 136.78], [195.42, 194.21], [228.16, 226.59], [229.38, 227.65], [260.84, 258.75], [320.68, 317.73]];
export const difference = (pts: [number, number][]): [number, number][] => pts.map(([air, other]) => [air, other - air]);

// ---- touching metal and wood

/** How readily each gives and takes heat at a touch (thermal effusivity, kJ per square metre, kelvin and root second). */
export const EFFUSIVITY = { skin: 1.0, metal: 7.23, wood: 0.5 };
export const HAND = 33;
/** The temperature where skin meets a large object at room temperature, just after touching. */
export const touch = (what: 'metal' | 'wood', room: number) =>
  (EFFUSIVITY.skin * HAND + EFFUSIVITY[what] * room) / (EFFUSIVITY.skin + EFFUSIVITY[what]);
