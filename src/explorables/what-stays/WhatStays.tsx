// The Blind Spot, part 6: life, and whether a living thing is its parts. Plan and choices: docs/blind-spot.md.

import { Article, Section } from '../../ui/Article';
import { Sources, type Work } from '../../ui/Sources';
import { useOpenAt } from '../../ui/useShared';
import { Aside, Predict, WhenNear } from '../../ui/widgets';
import { AEON, NAUTILUS } from '../blind-spot-works';
import { Cut, Garden, Lists, Stand, Stir, Through } from './Dishes';
import { GARDEN } from './model';

const SECTIONS = [
  { id: 'cut', title: 'Something that stays' },
  { id: 'through', title: 'What it is made of' },
  { id: 'stir', title: 'Nothing taken away' },
  { id: 'swap', title: 'Parts and wholes' },
  { id: 'test', title: 'Is it only chemistry?' },
  { id: 'garden', title: 'Your own dish' },
];

const WORKS: Work[] = [
  AEON, NAUTILUS,
  { authors: 'J. E. Pearson', year: '1993', title: 'Complex patterns in a simple system', venue: '*Science* 261(5118): 189–192', url: 'https://doi.org/10.1126/science.261.5118.189' },
  { authors: 'K.-J. Lee, W. D. McCormick, J. E. Pearson and H. L. Swinney', year: '1994', title: 'Experimental observation of self-replicating spots in a reaction–diffusion system', venue: '*Nature* 369: 215–218', url: 'https://doi.org/10.1038/369215a0' },
  { authors: 'C. Mariscal', year: '2026', title: 'Life', venue: '*Stanford Encyclopedia of Philosophy*', url: 'https://plato.stanford.edu/entries/life/' },
];
const MORE: Work[] = [
  { authors: 'F. G. Varela, H. R. Maturana and R. Uribe', year: '1974', title: 'Autopoiesis: the organization of living systems, its characterization and a model', venue: '*BioSystems* 5(4): 187–196', url: 'https://doi.org/10.1016/0303-2647(74)90031-8' },
  { authors: 'B. McMullin', year: '2004', title: 'Thirty years of computational autopoiesis: a review', venue: '*Artificial Life* 10(3): 277–295', url: 'https://doi.org/10.1162/1064546041255548' },
];

export function WhatStays() {
  useOpenAt('garden', GARDEN);
  return (
    <Article id="what-stays" sections={SECTIONS}>
      <p className="xp-lede">You are made of matter, but not for long of the same matter. You eat, breathe and shed, and you are still here. So what is it that stays?</p>
      <p>Take something apart, find out what the parts do, and you understand it. That has been science's best plan for four hundred years. Adam Frank, Marcelo Gleiser and Evan Thompson think that with living things it can lead us to
        overlook what is in front of us. This page follows that thought in a dish of chemistry, and then tests it.</p>

      <Section id="cut" n={1} title="Something that stays">
        <p>Here is a dish with two chemicals in it. One is food, and it flows in everywhere. The other turns food into more of itself, and slowly washes away. Where the second one is crowded together, there is a blue spot.</p>
        <Predict question="Half of a spot is cut away. What happens to the other half?"
          options={[{ label: 'It fades away' }, { label: 'It stays, as half a spot' }, { label: 'It grows whole again, and then becomes two', correct: true }]}>
          It heals, and the injury sets it dividing. Left alone, the same spot would have sat there for good.
        </Predict>
        <WhenNear minHeight={500}><Cut /></WhenNear>
        <p>This is John Pearson's discovery of 1993. It isn't only something computers do: a year later, he and others watched spots like these grow and divide in a real gel.</p>
      </Section>

      <Section id="through" n={2} title="What it is made of">
        <p>So a spot is a thing that can be hurt, and can heal. What is it made of?</p>
        <WhenNear minHeight={520}><Through /></WhenNear>
        <p>In a moment, hardly any of the first matter is left, and the spot is as big as ever. It isn't like a stone, which stays because its matter stays. It stays because something keeps happening. Stop the food, and it is gone.</p>
        <p>The authors draw on Alfred North Whitehead here, who held that what we call reality is made of processes and not of lumps. For a spot, or a flame, or a cat, that seems close to a plain description.</p>
      </Section>

      <Section id="stir" n={3} title="Nothing taken away">
        <p>If the spots were nothing but what is in the dish, then a dish with the same things in it would have the same spots.</p>
        <WhenNear minHeight={480}><Stir /></WhenNear>
        <p>All the parts were still there, in the same amounts. What was lost is how they were arranged, and with it the arrangement's way of keeping itself going. Once that is gone, the parts don't put it back.</p>
        <Aside title="Making itself">
          <p>In the 1970s Francisco Varela, Humberto Maturana and Ricardo Uribe proposed that this is the mark of life: a living system is a network of processes that makes the very parts it is made of, including an edge between itself and the
            rest. They called it autopoiesis, or self-making. A spot goes some of the way. It has no edge of its own.</p>
        </Aside>
      </Section>

      <Section id="swap" n={4} title="Parts and wholes">
        <p>The way to understand the dish was to take it to pieces: two chemicals, one reaction, a flow in and a flow out. That is a good way. We could not have made the figures otherwise.</p>
        <p>The swap comes afterwards. Having explained the spot with its parts, we say that the parts are what is really there, and that the spot was only a manner of speaking. The living thing in front of us becomes the appearance, and the
          molecules, which nobody meets in daily life, become the reality.</p>
        <p>The authors think that parts of science are already moving away from this. The study of complex systems, they write, looks at wholes: brains, organisms, the climate. What such a system does next depends on its state and on what is
          around it, and it can organize itself. Models like that are always partial, and always somebody's.</p>
        <p>They also give life a place that no other subject has. You don't only study living bodies. You study them with one. Everything that you know about molecules, you found out by being alive.</p>
      </Section>

      <Section id="test" n={5} title="Is it only chemistry?">
        <h3>There was nothing in there but parts</h3>
        <p>The first objection has been on the screen all along. Every tiny square of the dish followed one rule, and the rule mentions only the square and its four neighbors. Nowhere does it say "spot", or "heal", or "divide". And everything
          happened: the healing, the dividing, the passing through of matter. A critic can say that this is the triumph of parts, not the limit of it.</p>
        <p>What about stirring? "Parts" was never supposed to mean a shopping list. It means the parts, where they are, and what they do to each other. Stirring changed where they were.</p>
        <p>The authors' side can agree with all of that and ask what it leaves. You had to be told where every molecule was in order to get the spot. Once you put in the whole arrangement, it is no surprise to get the whole out. And nobody
          who had only the rule would have known to look for a thing that heals. Someone first had to see it.</p>

        <h3>The spot isn't alive</h3>
        <p>Second, if the dish is supposed to show us something about life, is a spot alive? Try to say what being alive takes.</p>
        <WhenNear minHeight={360}><Lists /></WhenNear>
        <p>It can be done. But notice how: you knew the answers first, and picked a list that gave them. Then try to let in the seed without the virus. By these tests, the two are exactly alike. Philosophers have argued over such lists for a long
          time, and some doubt that life needs a definition at all. The authors' side can say that you recognize a cat as alive long before you have a list, and use the cat to correct the list.</p>
        <p>The critic can say that we once recognized the sun as alive, too.</p>

        <h3>Does anything matter to it?</h3>
        <p>There is one difference that isn't on the list. When you cut a cat, it is bad for the cat. When you cut a spot, is it bad for the spot? It heals, but that may be only our way of describing it. If there is something about life that the
          dish leaves out, this may be the place. It is also where this page has to stop, because no one knows how to put it in a dish.</p>
        <Stand />
      </Section>

      <Section id="garden" n={6} title="Your own dish">
        <p>Change how fast food comes in and how fast things wash away. Most settings give an empty dish or a full one. In between are spots, stripes and mazes. Tap the dish to cut a hole in it.</p>
        <WhenNear minHeight={480}><Garden /></WhenNear>
        <Aside title="What the dish leaves out">
          <p>It is a model with two numbers in each of 9,216 squares, and its opposite edges are joined. Food comes in evenly everywhere, and real food doesn't. The model follows amounts and not single molecules, so it has none of their
            jitter. In the list, who does what is our own judgment, and some of it can be argued with: a virus makes copies only inside a cell, for instance, and a mule is only almost always sterile.</p>
        </Aside>
        <Sources works={WORKS} more={MORE}>
          <p>Life gets the least space in what we have read by the authors: a few passages in the 2019 essay and the 2024 interview. We haven't read their book's chapter on it. So the dish, the way that the
            argument is built around it, and the replies for each side are ours, and the authors might well make the case differently. For Pearson's paper we read the abstract. For Lee's, and for the further reading, we have seen little more than
            the titles.</p>
        </Sources>
      </Section>
    </Article>
  );
}
