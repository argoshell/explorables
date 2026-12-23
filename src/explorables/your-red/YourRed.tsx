// The Blind Spot, part 8: consciousness. Plan and choices: docs/blind-spot.md.

import { Article, Section } from '../../ui/Article';
import { Sources, type Work } from '../../ui/Sources';
import { useOpenAt } from '../../ui/useShared';
import { Aside, Predict, WhenNear } from '../../ui/widgets';
import { AEON, NAUTILUS } from '../blind-spot-works';
import { SWAPS } from './model';
import { Afterimage, AnnAndBen, Catch, OneMore, Physical, Stand } from './Reds';

const SECTIONS = [
  { id: 'after', title: 'Where is it?' },
  { id: 'swapped', title: 'Your red and mine' },
  { id: 'swap', title: 'Set aside, then missing' },
  { id: 'physical', title: 'Everything is physical?' },
  { id: 'test', title: 'Is it a real mystery?' },
  { id: 'catch', title: 'Catch the swap' },
];

const WORKS: Work[] = [
  AEON, NAUTILUS,
  { authors: 'J. Locke', year: '1690', title: '*An Essay Concerning Humane Understanding*', venue: 'Book II, Chapter XXXII, section 15', url: 'https://www.gutenberg.org/ebooks/10615' },
  { authors: 'A. Byrne', year: '2025', title: 'Inverted qualia', venue: '*Stanford Encyclopedia of Philosophy*', url: 'https://plato.stanford.edu/entries/qualia-inverted/' },
  { authors: 'R. Van Gulick', year: '2014', title: 'Consciousness', venue: '*Stanford Encyclopedia of Philosophy*', url: 'https://plato.stanford.edu/entries/consciousness/' },
];
const MORE: Work[] = [
  { authors: 'T. Nagel', year: '1974', title: 'What is it like to be a bat?', venue: 'Reissued by Oxford University Press, 2024', url: 'https://doi.org/10.1093/oso/9780197752791.001.0001' },
];

export function YourRed() {
  useOpenAt('catch', SWAPS);
  return (
    <Article id="your-red" sections={SECTIONS}>
      <p className="xp-lede">Science can tell you what light is, what it does in your eye, and where it goes in your brain. Does any of that tell you what it is like to see red?</p>
      <p>Adam Frank, Marcelo Gleiser and Evan Thompson say no, and that the reason is not that we have too few facts. This page gives their argument, and then tests it.</p>

      <Section id="after" n={1} title="Where is it?">
        <p>Begin with a color that isn't anywhere.</p>
        <WhenNear minHeight={360}><Afterimage /></WhenNear>
        <p>Most people see a pinkish glow, though not everyone does. Its cause is no secret: the part of your eye that was looking at the disc has got used to it, and for a while it answers less.</p>
        <p>But where was the pink? Not on the screen, which was white. Nor will anyone who opens your head find anything pink. The only one who could tell us was you. A color like that is what philosophers call a <b>quale</b>: what
          something is like for the one who has it.</p>
      </Section>

      <Section id="swapped" n={2} title="Your red and mine">
        <p>Here is an old worry. In 1690 John Locke asked whether a violet might look to one person the way a marigold looks to another. They would use the same words, and never find out.</p>
        <Predict question="Ben sees every color swapped with its opposite, and has done all his life. If you ask him the names of colors, how often will he be wrong?"
          options={[{ label: 'Always' }, { label: 'About half the time' }, { label: 'Never', correct: true }]}>
          Never. Whatever Ben sees when he looks at a tomato, he learned to call it "red".
        </Predict>
        <WhenNear minHeight={360}><AnnAndBen /></WhenNear>
        <p>A camera and a computer could give the same answers, too. So there seem to be two things here: what Ben does, which anyone can study, and what it is like to be him, which these questions don't touch.</p>
      </Section>

      <Section id="swap" n={3} title="Set aside, then missing">
        <p>The authors have an account of how we got here. Science, they say, begins by setting something aside. People don't always agree about how things look or taste or feel. So we leave that out, and build models from what everyone can
          agree on: positions, times, numbers. It works extremely well.</p>
        <p>The swap comes when the models are finished. We take them for the whole of reality, look through them for experience, and don't find it. That is what makes it look like such a mystery. It was never lost. It was put outside the door
          at the start, so that the work could begin.</p>
        <p>They go further. Even the picture of a mind in here, looking at a world out there, may be something that we add afterwards. William James thought that living has no such split until we stop to reflect on it. Vasubandhu, a Buddhist
          philosopher some fifteen centuries before him, called the split a distortion. And you may know the feeling of being so taken up in a dance, or a piece of music, that there was no "you" watching. There was only what was going on.</p>
        <p>That sheer presence is what the authors want us to notice. Science has no account of it, they say, and there would be no science without it, since any measurement has to be present to somebody.</p>
      </Section>

      <Section id="physical" n={4} title="Everything is physical?">
        <p>There is a short way with all this: say that everything is physical, experience included, and that science will get to it. The authors reply with a dilemma named after the philosopher Carl Hempel. What does "physical" mean?</p>
        <WhenNear minHeight={260}><Physical /></WhenNear>
        <p>Either way, they conclude, "everything is physical" is not something that science has found. It is a philosophy, and one can do all of science without it.</p>
      </Section>

      <Section id="test" n={5} title="Is it a real mystery?">
        <h3>We could have caught Ben</h3>
        <p>Look at the argument with Ann and Ben again. It rests on the claim that nothing could ever show the difference. Is that so?</p>
        <WhenNear minHeight={360}><OneMore /></WhenNear>
        <p>Colors aren't a perfect ring. The most vivid yellow is much lighter than the most vivid blue. Swap them, and Ben will give himself away as soon as anyone asks which is lighter. So something that seemed hidden for ever turned out to
          leave a trace. A critic will say that this is how it always goes. What red is like may be nothing more than its place among all the other colors, and its place can be measured.</p>
        <p>The authors' side has an answer. You can design a cleverer swap, one that turns light and dark around as well, and it is harder to rule out. More to the point, suppose that we had Ben's whole map of colors, every likeness and every
          difference. We would know the shape of his experience. Would that explain why there is any?</p>

        <h3>They said that about life</h3>
        <p>The second objection is from history. Not so long ago, serious people held that living things must have some vital force, since mere chemistry could never heal or grow. Nobody refuted them with one great discovery. The question just wore
          away, one mechanism at a time. Perhaps consciousness will go the same way.</p>
        <p>The reply is that healing and growing were always things that a body does, and science is good at explaining what things do. Here the puzzle is that there is something left when all the doing has been explained. The critic can ask how you
          know that there will be something left, since nobody has yet explained all the doing.</p>

        <h3>What do we do with it?</h3>
        <p>Third, suppose that the authors are right, and that experience comes first. What should a scientist do differently tomorrow? "Notice what you have set aside" is good advice, but it isn't an experiment. The authors might say that not every
          mistake is one that an experiment can put right. If you have mixed up the map and the land, more surveying won't help.</p>
        <Stand />
        <p>Many philosophers would add a fourth answer: experience is real, and is something more in the world than physics has so far described. It is a kind of Found. It puts experience on the list of things, and then has to say why the list seemed complete without it.</p>
      </Section>

      <Section id="catch" n={6} title="Catch the swap">
        <p>You choose the swap this time. Which one would keep Ben's secret best?</p>
        <WhenNear minHeight={480}><Catch /></WhenNear>
        <Aside title="What this leaves out">
          <p>The ring has the twelve strongest colors of an ordinary screen, and how light each one is comes from a standard formula for screens. Two colors count as different when they are at least 5 points apart out of 100. The ring of colors that people sense is
            shaped differently, and has other lopsided places. Alex Byrne's article discusses which swaps could get past them all. One is to trade red with green and leave the rest.</p>
        </Aside>
        <Sources works={WORKS} more={MORE}>
          <p>The authors' argument follows their 2019 essay. We haven't read their book's chapter on consciousness. The essay speaks of qualia, but Ann and Ben are Locke's idea and not the authors', and they might not choose to argue that way. The
            afterimage, the meanings of "physical" as we have worded them, and the replies made for each side in the last part are ours.</p>
        </Sources>
      </Section>
    </Article>
  );
}
