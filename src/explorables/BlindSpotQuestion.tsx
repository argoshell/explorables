// The closing question of a page in the Blind Spot series, always answered by the same three voices.

import { OpenQuestion, type View } from '../ui/OpenQuestion';
import { VOICES } from './blind-spot-voices';

export type Voices = Record<keyof typeof VOICES, View>;

export function BlindSpotQuestion({ question, views }: { question: string; views: Voices }) {
  return (
    <>
      <OpenQuestion question={question} views={(['found', 'made', 'lived'] as const).map((k) => ({ ...views[k], label: VOICES[k].name }))} />
      <p className="muted small">The same three voices, Found, Made and Lived, answer at the end of every page in <a href="#/blind-spot">this series</a>.</p>
    </>
  );
}
