// The Blind Spot, part 7: cognition, and whether the world is a model in the brain. Plan and choices: docs/blind-spot.md.

import { Article, Section } from '../../ui/Article';
import { Sources, type Work } from '../../ui/Sources';
import { useOpenAt } from '../../ui/useShared';
import { Aside, Predict, WhenNear } from '../../ui/widgets';
import { NAUTILUS } from '../blind-spot-works';
import { Bumps, ByHand, Fog, OwnField, Stand, TwoFielders } from './Balls';
import { FIELD } from './model';

const SECTIONS = [
  { id: 'bumps', title: 'Bumps and dents' },
  { id: 'fog', title: 'Seeing as guessing' },
  { id: 'swap', title: 'The trouble with hallucination' },
  { id: 'catch', title: 'Catching without a map' },
  { id: 'test', title: 'Does it need a model?' },
  { id: 'field', title: 'Your own hit' },
];

const WORKS: Work[] = [
  NAUTILUS,
  { authors: 'A. Clark', year: '2013', title: 'Whatever next? Predictive brains, situated agents, and the future of cognitive science', venue: '*Behavioral and Brain Sciences* 36(3): 181–204', url: 'https://doi.org/10.1017/S0140525X12000477' },
  { authors: 'S. Chapman', year: '1968', title: 'Catching a baseball', venue: '*American Journal of Physics* 36(10): 868–870', url: 'https://doi.org/10.1119/1.1974297' },
  { authors: 'P. W. Fink, P. S. Foo and W. H. Warren', year: '2009', title: 'Catching fly balls in virtual reality: a critical test of the outfielder problem', venue: '*Journal of Vision* 9(13): 14', url: 'https://doi.org/10.1167/9.13.14' },
  { authors: 'M. K. McBeath, D. M. Shaffer and M. K. Kaiser', year: '1995', title: 'How baseball outfielders determine where to run to catch fly balls', venue: '*Science* 268(5210): 569–573', url: 'https://doi.org/10.1126/science.7725104' },
  { authors: 'L. Shapiro, S. Spaulding and G. Dove', year: '2026', title: 'Embodied cognition', venue: '*Stanford Encyclopedia of Philosophy*', url: 'https://plato.stanford.edu/entries/embodied-cognition/' },
];
const MORE: Work[] = [
  { authors: 'V. S. Ramachandran', year: '1988', title: 'Perception of shape from shading', venue: '*Nature* 331: 163–166', url: 'https://doi.org/10.1038/331163a0' },
];

export function CatchABall() {
  useOpenAt('field', FIELD);
  return (
    <Article id="catch-a-ball" sections={SECTIONS}>
      <p className="xp-lede">Some scientists say that you have never seen the world. What you see is a model of it that your brain makes up, checked against a few signals from outside. If that is right, where does it leave the brain?</p>
      <p>Adam Frank, Marcelo Gleiser and Evan Thompson think that the idea defeats itself, and that it starts from a wrong picture of what a mind is. This page gives the idea its best case, then their objection. Then it puts both to
        work catching a ball.</p>

      <Section id="bumps" n={1} title="Bumps and dents">
        <Predict question="You look at a picture of a bump, and turn the picture upside down. What will you see?"
          options={[{ label: 'The same bump, upside down' }, { label: 'A dent', correct: true }]}>
          For most people it becomes a dent. Try it. Nothing in the picture has changed except which way up it is.
        </Predict>
        <WhenNear minHeight={360}><Bumps /></WhenNear>
        <p>The discs are flat, and all the same except that some are the other way up. A disc that is lighter on top looks like a bump, because light mostly comes from above. You didn't decide that. By the time you see anything, the light has already been assumed.</p>
      </Section>

      <Section id="fog" n={2} title="Seeing as guessing">
        <p>So part of what you see is what you expect. One theory makes that the whole story of the brain: it is always predicting, and the senses only report how wrong it was. How much each side counts depends on how good the signal is.</p>
        <WhenNear minHeight={380}><Fog /></WhenNear>
        <p>In good light the eyes win. In fog, expectation does. A brain that works like this makes the best of poor information, and Andy Clark has argued that it may be the best clue we have to one science of mind and action.</p>
        <p>From here it is a short step to a famous slogan: what we call reality is a <b>controlled hallucination</b>. The brain makes it up, and the senses keep it in line.</p>
      </Section>

      <Section id="swap" n={3} title="The trouble with hallucination">
        <p>Thompson's objection is that if you take the slogan at its word, it saws off the branch it is sitting on.</p>
        <p>How do we know that brains make predictions? Scientists looked at brains, through instruments, and talked to each other about them. But on this story, what each of them saw was a model in their own head. So the brain on the
          screen is part of somebody's hallucination, and so are the other scientists. The theory needs a real brain to do the hallucinating, and has given up its right to one.</p>
        <p>He adds that nobody would do science alone in a world of their own. Experience is shared. It has a history, a culture, and a living body.</p>
        <p>Here is the swap, once more. We start by seeing things, together. We find out a great deal about how seeing works. Then we take the account of how seeing works for the only thing there is, and the seeing that we started from
          becomes a trick of the machine. "You are nothing but a meat computer", Frank says, isn't something that science has found. It is a philosophy that has been stuck onto it.</p>
        <p>If the mind isn't a model in the skull, what else could it be? Frank tells a story. The thinker Gregory Bateson asked the scientist Jonas Salk where his mind was, and Salk pointed to his head. No, said Bateson, and waved a hand at the
          space around and between them.</p>
      </Section>

      <Section id="catch" n={4} title="Catching without a map">
        <p>That may sound vague. Here is a case where you can try it. A ball is hit high into the air, and you have about four seconds to be where it comes down.</p>
        <p>You might think that you need to work out its path. In 1968 the physicist Seville Chapman pointed out that you don't. If you run so that the ball seems to climb at a steady rate, you will be there when it lands.</p>
        <WhenNear minHeight={520}><ByHand /></WhenNear>
        <p>If the ball seems to climb faster and faster, it is going over your head: back up. If it slows down, it will drop in front of you: run in. At no moment do you know where it will land. You find out by being there.</p>
        <p>So where was the knowledge of how to catch it? Not in the ball, and not quite in your head. It was in the loop: what you see changes how you run, and how you run changes what you see.</p>
      </Section>

      <Section id="test" n={5} title="Does it need a model?">
        <h3>Two fielders</h3>
        <p>Perhaps the brain works out the landing place anyway, and we don't notice. The two ways of catching can be told apart. One fielder watches, as you did. The other looks for a moment, works out exactly where the ball will land, and
          runs there.</p>
        <WhenNear minHeight={620}><TwoFielders /></WhenNear>
        <p>In still air they both make the catch. When something changes in flight, you can. Philip Fink, Patrick Foo and William Warren did this with people, in virtual reality: they changed how the ball moved while it was in the air. People did what
          the watcher does. They didn't run to where the ball would have landed.</p>
        <p>Watching has its limits: a strong enough wind carries the ball away faster than anyone can run. But short of that it needs no warning. That is a point for the authors. The best place to look for the mind, in this case, is a body that is busy with something.</p>

        <h3>But look away</h3>
        <p>The watcher has a weakness, and you may have found it. Hide the ball, and there is no loop. In a wind, the watcher then goes wrong. And much of what minds do is like that. You can plan tomorrow, miss someone who is
          away, or replay a catch with your eyes shut. There is nothing there to keep on the bar. Something has to stand in for what is absent, a critic will say, and that is all anyone means by a model.</p>
        <p>The authors' side can answer that this may be the special case and not the usual one, learned from the loop and always going back to it. They needn't say that the brain does nothing. They say that it isn't the whole of the mind.</p>

        <h3>A slogan isn't a theory</h3>
        <p>Does the theory of the predicting brain really defeat itself? Only if you hold on to the word "hallucination". A critic can let it go. Seeing involves guessing, and the guesses are mostly good, because the world corrects
          them. The scientist's view of a brain is a guess of the same kind, and a well tested one. Nothing there says that the brain isn't real. Clark's own paper speaks of agents that are placed in a world.</p>
        <p>The authors could take that as agreement. If seeing is a way of being in touch with the world, then it isn't a show inside the head. What they object to is the picture, and it is the picture that people remember.</p>
        <Stand />
      </Section>

      <Section id="field" n={6} title="Your own hit">
        <p>Is there a ball that working it out will catch, and watching won't?</p>
        <WhenNear minHeight={600}><OwnField /></WhenNear>
        <Aside title="What this leaves out">
          <p>In still air we tried more than 4,000 hits, and found none that working it out would catch and watching wouldn't. There is no air to slow the ball, and it comes straight at the fielders, never to one side. Both can run at 8 meters per second at once, without having to speed up first, and both catch anything within a meter. The one who watches takes
            the first 0.3 seconds to see how fast the ball seems to climb. How real fielders deal with the sideways part is still argued about: Michael McBeath and his colleagues proposed a different rule for it. The numbers for the car in the
            fog are ours.</p>
        </Aside>
        <Sources works={WORKS} more={MORE}>
          <p>The authors' argument follows their interview of 2024, which is brief on this. We haven't read their book's chapter on cognition. The ball is our example and not theirs, and so are the replies for each side in the last part. For the
            papers on catching, and for Clark's, we read the abstracts, and for Fink's the first part as well.</p>
        </Sources>
      </Section>
    </Article>
  );
}
