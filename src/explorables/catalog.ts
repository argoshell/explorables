// Every series and every explorable on the site, in the order they are shown. Adding one here is all the registration it needs.

import type { ComponentType } from 'react';
import { VOICES } from './blind-spot-voices';

/** Pages that belong together and are read in order. The home page shows one card for the whole series. */
export interface Series {
  /** Its address, #/<id>, and the start of its pages' addresses. Not 'explore'. Never change it once published. */
  id: string;
  title: string;
  subtitle: string;
  /** Paragraphs at the top of the series' own page. *Asterisks* mark italics. */
  intro: string[];
  /** Voices that come back on every page, explained on the series' page. */
  voices?: { name: string; says: string }[];
}

export const series: Series[] = [
  {
    id: 'blind-spot', title: 'The Blind Spot', subtitle: 'Does science forget the experience that it starts from? Nine pages on an argument by a physicist, an astronomer and a philosopher.',
    intro: [
      'Adam Frank, Marcelo Gleiser and Evan Thompson think that science has a blind spot. It begins with what people see, feel and do, and builds something simpler out of it. Then, they say, we take the simple thing for the real one, and forget where it came from.',
      'Each page takes one case, gives their argument its best form, and then tests it. None of them tells you who is right. The order is that of their book, *The Blind Spot* (2024), but the pages follow a shorter essay by the same authors and an interview with them. You can start anywhere.',
      'Every page ends with a question, and the same three voices answer it. None is marked right.',
    ],
    voices: Object.values(VOICES),
  },
];

export interface Explorable {
  /** Its folder under src/explorables/, and the end of its address: #/<series>/<id>, or #/explore/<id> without a series. Lowercase words with hyphens; never change it once published. */
  id: string;
  /** Concept first, in a few words. */
  title: string;
  /** The question or idea in plain words. *Asterisks* mark italics. */
  subtitle: string;
  /** The id of the series it belongs to, if any. */
  series?: string;
  /** The work it follows, if there is one: "after Author (year)". */
  source?: string;
  /** Not yet reviewed: marked as a draft on the page and the home page. */
  draft?: boolean;
  load: () => Promise<ComponentType>;
}

/** A small worked example of the kit, to copy from. It is in `npm run dev` and `npm run preview:example`, never on the site. */
const example: Explorable = {
  id: 'example', title: 'A cooling cup', subtitle: 'How long does tea stay hot, and what decides it?', source: 'example of the kit', draft: true,
  load: () => import('./_example/Example').then((m) => m.Example),
};

export const explorables: Explorable[] = [
  {
    id: 'frictionless-slope', title: 'The frictionless slope', series: 'blind-spot', draft: true, source: 'after Frank, Gleiser and Thompson',
    subtitle: 'Galileo\'s law describes a slope that nobody has ever seen. So what is it about?',
    load: () => import('./frictionless-slope/FrictionlessSlope').then((m) => m.FrictionlessSlope),
  },
  {
    id: 'three-thermometers', title: 'Three thermometers', series: 'blind-spot', draft: true, source: 'after Frank, Gleiser and Thompson',
    subtitle: 'In the same tub they read 50, 44 and 26. Which one is right?',
    load: () => import('./three-thermometers/ThreeThermometers').then((m) => m.ThreeThermometers),
  },
  {
    id: 'clock-time', title: 'What clocks leave out', series: 'blind-spot', draft: true, source: 'after Frank, Gleiser and Thompson',
    subtitle: 'A clock counts moments. You live through them. Which of the two is time?',
    load: () => import('./clock-time/ClockTime').then((m) => m.ClockTime),
  },
  {
    id: 'before-you-look', title: 'Before you look', series: 'blind-spot', draft: true, source: 'after Frank, Gleiser and Thompson',
    subtitle: 'Is an electron somewhere before it is found? Four stories fit the same dots.',
    load: () => import('./before-you-look/BeforeYouLook').then((m) => m.BeforeYouLook),
  },
  {
    id: 'fish-in-the-bowl', title: 'A fish in the bowl', series: 'blind-spot', draft: true, source: 'after Frank, Gleiser and Thompson',
    subtitle: 'Nobody can step outside the universe to look at it. What can we know of the whole?',
    load: () => import('./fish-in-the-bowl/FishInTheBowl').then((m) => m.FishInTheBowl),
  },
  {
    id: 'what-stays', title: 'What stays', series: 'blind-spot', draft: true, source: 'after Frank, Gleiser and Thompson',
    subtitle: 'A spot in a dish heals, divides, and keeps none of its matter. So what is it?',
    load: () => import('./what-stays/WhatStays').then((m) => m.WhatStays),
  },
  {
    id: 'catch-a-ball', title: 'How to catch a ball', series: 'blind-spot', draft: true, source: 'after Frank, Gleiser and Thompson',
    subtitle: 'Is the world you see a model in your brain? Try catching something without one.',
    load: () => import('./catch-a-ball/CatchABall').then((m) => m.CatchABall),
  },
  {
    id: 'your-red', title: 'Is your red my red?', series: 'blind-spot', draft: true, source: 'after Frank, Gleiser and Thompson',
    subtitle: 'Two people see opposite colors and give the same answers. Could anyone ever tell?',
    load: () => import('./your-red/YourRed').then((m) => m.YourRed),
  },
  {
    id: 'one-number', title: 'The most you can take', series: 'blind-spot', draft: true, source: 'after Frank, Gleiser and Thompson',
    subtitle: 'A sea run by one number, and a planet of daisies that nobody runs.',
    load: () => import('./one-number/OneNumber').then((m) => m.OneNumber),
  },
  ...(import.meta.env.DEV || import.meta.env.MODE === 'example' ? [example] : []),
];

export const explorableById = (id: string) => explorables.find((e) => e.id === id);
export const seriesById = (id?: string) => series.find((s) => s.id === id);
export const pagesOf = (id: string) => explorables.filter((e) => e.series === id);
/** A page's address after '#/'. */
export const routeOf = (e: Explorable) => `${e.series ?? 'explore'}/${e.id}`;
/** Pages of a series were first published at #/explore/<id>: the hash they have now, with any settings kept, or null if this one is current. */
export function movedHash(hash: string): string | null {
  const m = /^#\/explore\/([a-z0-9-]+)(\?.*)?$/.exec(hash), entry = m && explorableById(m[1]);
  return entry?.series ? `#/${routeOf(entry)}${m?.[2] ?? ''}` : null;
}
