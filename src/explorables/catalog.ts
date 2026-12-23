// Every explorable on the site, in the order the home page shows them. Adding one here is all the registration it needs.

import type { ComponentType } from 'react';

export interface Explorable {
  /** Its folder under src/explorables/ and its address, #/explore/<id>. Lowercase words with hyphens; never change it once published. */
  id: string;
  /** Concept first, in a few words. */
  title: string;
  /** The question or idea in plain words. *Asterisks* mark italics. */
  subtitle: string;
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
    id: 'frictionless-slope', title: 'The frictionless slope', draft: true, source: 'after Frank, Gleiser and Thompson',
    subtitle: 'Galileo\'s law describes a slope that nobody has ever seen. So what is it about?',
    load: () => import('./frictionless-slope/FrictionlessSlope').then((m) => m.FrictionlessSlope),
  },
  {
    id: 'three-thermometers', title: 'Three thermometers', draft: true, source: 'after Frank, Gleiser and Thompson',
    subtitle: 'In the same tub they read 50, 44 and 26. Which one is right?',
    load: () => import('./three-thermometers/ThreeThermometers').then((m) => m.ThreeThermometers),
  },
  {
    id: 'clock-time', title: 'What clocks leave out', draft: true, source: 'after Frank, Gleiser and Thompson',
    subtitle: 'A clock counts moments. You live through them. Which of the two is time?',
    load: () => import('./clock-time/ClockTime').then((m) => m.ClockTime),
  },
  {
    id: 'before-you-look', title: 'Before you look', draft: true, source: 'after Frank, Gleiser and Thompson',
    subtitle: 'Is an electron somewhere before it is found? Four stories fit the same dots.',
    load: () => import('./before-you-look/BeforeYouLook').then((m) => m.BeforeYouLook),
  },
  {
    id: 'fish-in-the-bowl', title: 'A fish in the bowl', draft: true, source: 'after Frank, Gleiser and Thompson',
    subtitle: 'Nobody can step outside the universe to look at it. What can we know of the whole?',
    load: () => import('./fish-in-the-bowl/FishInTheBowl').then((m) => m.FishInTheBowl),
  },
  {
    id: 'what-stays', title: 'What stays', draft: true, source: 'after Frank, Gleiser and Thompson',
    subtitle: 'A spot in a dish heals, divides, and keeps none of its matter. So what is it?',
    load: () => import('./what-stays/WhatStays').then((m) => m.WhatStays),
  },
  {
    id: 'catch-a-ball', title: 'How to catch a ball', draft: true, source: 'after Frank, Gleiser and Thompson',
    subtitle: 'Is the world you see a model in your brain? Try catching something without one.',
    load: () => import('./catch-a-ball/CatchABall').then((m) => m.CatchABall),
  },
  {
    id: 'your-red', title: 'Is your red my red?', draft: true, source: 'after Frank, Gleiser and Thompson',
    subtitle: 'Two people see opposite colors and give the same answers. Could anyone ever tell?',
    load: () => import('./your-red/YourRed').then((m) => m.YourRed),
  },
  {
    id: 'one-number', title: 'The most you can take', draft: true, source: 'after Frank, Gleiser and Thompson',
    subtitle: 'A sea run by one number, and a planet of daisies that nobody runs.',
    load: () => import('./one-number/OneNumber').then((m) => m.OneNumber),
  },
  ...(import.meta.env.DEV || import.meta.env.MODE === 'example' ? [example] : []),
];

export const explorableById = (id: string) => explorables.find((e) => e.id === id);
