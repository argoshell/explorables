// The Blind Spot, part 5: cosmology, or describing a universe from inside it. Plan and choices: docs/blind-spot.md.

import { Article, Section } from '../../ui/Article';
import { Sources, type Work } from '../../ui/Sources';
import { useOpenAt } from '../../ui/useShared';
import { Aside, Predict, WhenNear } from '../../ui/widgets';
import { AEON, NAUTILUS } from '../blind-spot-works';
import { WORLD } from './model';
import { HowFlat, Lamp, OwnWorld, Stand, Triangles } from './Worlds';

const SECTIONS = [
  { id: 'inside', title: 'From inside' },
  { id: 'flat', title: 'How flat is flat?' },
  { id: 'told', title: 'Part of the picture' },
  { id: 'swap', title: 'The view from nowhere' },
  { id: 'test', title: 'Can\'t, or haven\'t yet?' },
  { id: 'world', title: 'Your own world' },
];

const WORKS: Work[] = [
  NAUTILUS, AEON,
  { authors: 'C. Smeenk and G. Ellis', year: '2017', title: 'Philosophy of cosmology', venue: '*Stanford Encyclopedia of Philosophy*', url: 'https://plato.stanford.edu/entries/cosmology/' },
  { authors: 'Planck Collaboration', year: '2020', title: 'Planck 2018 results. VI. Cosmological parameters', venue: '*Astronomy & Astrophysics* 641: A6', url: 'https://arxiv.org/abs/1807.06209' },
  { authors: 'A. Comte', year: '1835', title: '*Cours de philosophie positive*', venue: 'Volume 2, lesson 19', url: 'https://www.gutenberg.org/ebooks/31882' },
];
const MORE: Work[] = [
  { authors: 'K. R. Popper', year: '1950', title: 'Indeterminism in quantum physics and in classical physics', venue: '*British Journal for the Philosophy of Science* 1: 117–133 and 173–195', url: 'https://doi.org/10.1093/bjps/I.2.117' },
  { authors: 'S. Rummens and S. E. Cuypers', year: '2010', title: 'Determinism and the paradox of predictability', venue: '*Erkenntnis* 72: 233–249', url: 'https://doi.org/10.1007/s10670-009-9199-1' },
];

export function FishInTheBowl() {
  useOpenAt('world', WORLD);
  return (
    <Article id="fish-in-the-bowl" sections={SECTIONS}>
      <p className="xp-lede">To see the shape of something, you step back from it. Nobody can step back from the universe. So what can we know about the whole of it?</p>
      <p>When we talk about the universe as a thing, Marcelo Gleiser says, we should remember that we are inside it, like a fish in a bowl. With Adam Frank and Evan Thompson, he argues that much of modern cosmology
        forgets this. This page gives their argument, and then tests it.</p>

      <Section id="inside" n={1} title="From inside">
        <p>Begin with a simpler world: the surface of a ball. A very flat fish swims around on it. It can't jump off, and it can't see up or down.</p>
        <Predict question="Can the fish find out that its world is round, without ever leaving the surface or going all the way around?"
          options={[{ label: 'Yes', correct: true }, { label: 'No: it would have to see it from outside' }]}>
          It can. On a flat sheet, the angles of a triangle add up to 180 degrees. On a ball they add up to more. The fish only has to draw a triangle and measure.
        </Predict>
        <WhenNear minHeight={380}><Triangles /></WhenNear>
        <p>So being inside isn't hopeless. The shape of a world leaves traces that can be found within it. Keep that in mind, because it will count against the argument to come.</p>
      </Section>

      <Section id="flat" n={2} title="How flat is flat?">
        <p>In a big enough world, though, any triangle that you can manage looks nearly flat. And every measurement has an error.</p>
        <WhenNear minHeight={300}><HowFlat /></WhenNear>
        <p>There is something lopsided here. With enough care, the fish can prove that its world is round. It can never prove that its world is flat and goes on for ever. However good the measurement, a ball that is big
          enough will fit it too.</p>
        <p>We are in the same position. Astronomers have done something like this with the oldest light there is. Space looks flat, to within a few tenths of a percent. That fits with a universe that has no end. It also fits
          with one that closes on itself, if it is large enough: by our reckoning, at least 1.6 trillion light years around. We can see across about 93 billion.</p>
        <p>Gleiser draws the moral. What we measure is only ever close to flat, so it can't tell us that the universe is infinite. It could still be a very large sphere.</p>
        <Aside title="How we got 1.6 trillion">
          <p>The Planck satellite's team, together with galaxy surveys, gives the curvature of space as 0.001, give or take 0.002, in units where zero is flat and below zero closes on itself. Two errors below the middle is
            −0.003. For the simplest closed shape, and with the same team's rate of expansion, that makes the distance around about 1,660 billion light years. There are also shapes that are flat and still finite.</p>
        </Aside>
      </Section>

      <Section id="told" n={3} title="Part of the picture">
        <p>The fish's second problem is odder. A theory of the whole world would be a theory of the fish as well, and of anything that the fish does after reading the theory.</p>
        <p>Here is the smallest world with that problem. It has a lamp in it, and a forecaster who knows exactly how the lamp is wired.</p>
        <WhenNear minHeight={330}><Lamp /></WhenNear>
        <p>There is nothing mysterious about the lamp. With the forecast out of its sight, it is perfectly predictable. But no forecast that it gets to see can be right. The forecaster knows everything there is to know. The
          trouble is only that the forecast has become part of what it is about.</p>
        <p>For most of science this doesn't matter. An eclipse doesn't read the newspaper. But a description of absolutely everything has nowhere else to be.</p>
        <Aside title="Whose lamp is this?">
          <p>Not the authors'. Philosophers have discussed predictors like this since at least the 1950s. We use it to show one way in which "describe the whole from inside" could fail for a reason that isn't a lack of data. A
            universe with nothing contrary in it wouldn't have the problem.</p>
        </Aside>
      </Section>

      <Section id="swap" n={4} title="The view from nowhere">
        <p>Physics works by taking a piece of the world and looking at it from outside. You say how the piece starts out, you apply the laws, and you see what comes next. The authors' complaint is about what happens when the piece is
          everything.</p>
        <p>To know how a system starts out, you have to measure all of it. For the universe, there is no place to do that from: there is only the box, as the essay puts it, and no outside. So a first cause of
          everything, on their view, isn't just unknown. It is something that science can't make sense of.</p>
        <p>The swap goes like this. We are inside, looking out. We build a model of what we see. Then we picture the model from outside, as a ball hanging in front of us, and take the picture for the universe. After that, it is
          easy to make more of them. Frank's example is the multiverse: one abstraction on top of another, until it seems that there must be endless universes that no one could ever observe.</p>
      </Section>

      <Section id="test" n={5} title="Can't, or haven't yet?">
        <h3>"Never" has a bad record</h3>
        <p>In 1835 the philosopher Auguste Comte wrote about what we could learn of the stars. Their shapes, distances, sizes and motions, perhaps. But we could never, by any means, study their chemical composition. By 1860
          Gustav Kirchhoff and Robert Bunsen had shown how to read the chemistry of the sun in its light.</p>
        <p>Comte had a good argument, too. All we get from the stars is what we can see. What he missed was how much was in it. A critic can say that the authors are Comte again: someone explains why we can't know something from here, and
          then someone else finds a trace of it that has reached us. The fish found one.</p>
        <p>The authors can say that the cases differ. The stars were far away, but they were still something that we could look at from outside. And the fish learned the shape of its whole world only by assuming that the part it
          hadn't seen was like the part it had. Nothing it measured told it that.</p>

        <h3>The models do well</h3>
        <p>Second, cosmologists may not be making the mistake. The standard model of cosmology fits a great many observations with only six adjustable numbers, and it is a model of what can be seen. Some of the sharpest arguments
          about whether a multiverse is science come from cosmologists. If physicists are asking that themselves, then the method seems to be looking after itself.</p>

        <h3>What does experience have to do with it?</h3>
        <p>Third, being inside is one thing, and being someone who experiences is another. A camera would be inside the universe too. Everything on this page about triangles and forecasts would hold for a robot fish. So has the
          argument shown that cosmology leaves out experience, or only that it is done from somewhere?</p>
        <p>The authors could say that "from somewhere" is where it starts. A view needs somebody to have it, and nobody has ever had a view of the universe from no point in it. The critic will answer that this is just as true of a view
          of a teapot, and we know plenty about teapots.</p>
        <Stand />
      </Section>

      <Section id="world" n={6} title="Your own world">
        <p>A longer triangle shows more. How much of its world does the fish have to cross, to know the shape?</p>
        <WhenNear minHeight={440}><OwnWorld /></WhenNear>
        <Aside title="What this leaves out">
          <p>The measurement always comes out at the true value, with an error stated beside it. A real one would miss a little. A world counts as fitting if it is within two standard errors. The world is a perfect ball; on one with
            bumps, a fish that measured only near a bump would be fooled. And space has three dimensions, not two. The same reasoning works, but it is harder to draw.</p>
        </Aside>
        <Sources works={WORKS} more={MORE}>
          <p>The authors' argument follows their 2019 essay and their interview of 2024. We haven't read their book's chapter on cosmology. The fish on the ball, the lamp, the comparison with Comte, and the replies made for each side in the
            last part are ours. The date for Kirchhoff and Bunsen comes from an encyclopedia, and we know the further reading only by its titles.</p>
        </Sources>
      </Section>
    </Article>
  );
}
