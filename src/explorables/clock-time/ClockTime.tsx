// The Blind Spot, part 3: clock time and lived time, from Bergson and Einstein's debate. Plan and choices: docs/blind-spot.md.

import { useEffect } from 'react';
import { Article, Section } from '../../ui/Article';
import { Sources, type Work } from '../../ui/Sources';
import { Aside, Predict, WhenNear } from '../../ui/widgets';
import { AEON, NAUTILUS } from '../blind-spot-works';
import { Flashes, Flights, Planner, Stand, Twins } from './Clocks';
import { Film, TenSeconds, Tune } from './Felt';
import { FasterWorld, MeasureIt } from './Reading';
import { sharedTrip } from './model';

const SECTIONS = [
  { id: 'feel', title: 'Ten seconds' },
  { id: 'tune', title: 'One note at a time' },
  { id: 'measure', title: 'Try to measure it' },
  { id: 'clocks', title: 'No shared now' },
  { id: 'swap', title: 'The physicist\'s time' },
  { id: 'test', title: 'Is it a mistake?' },
  { id: 'trip', title: 'Your own trip' },
];

const WORKS: Work[] = [
  AEON,
  { authors: 'E. Thompson', year: '2024', title: 'Who really won when Bergson and Einstein debated time?', venue: '*Aeon*, 30 September', url: 'https://aeon.co/essays/who-really-won-when-bergson-and-einstein-debated-time' },
  NAUTILUS,
  { authors: 'H. Bergson', year: '1889', title: '*Time and Free Will*', venue: 'Translated by F. L. Pogson, 1910', url: 'https://www.gutenberg.org/ebooks/56852' },
  { authors: 'J. C. Hafele and R. E. Keating', year: '1972', title: 'Around-the-world atomic clocks: observed relativistic time gains', venue: '*Science* 177(4044): 168–170', url: 'https://doi.org/10.1126/science.177.4044.168' },
  { authors: 'J. C. Hafele and R. E. Keating', year: '1972', title: 'Around-the-world atomic clocks: predicted relativistic time gains', venue: '*Science* 177(4044): 166–168', url: 'https://doi.org/10.1126/science.177.4044.166' },
  { authors: 'L. Lawlor and V. Moulard-Leonard', year: '2025', title: 'Henri Bergson', venue: '*Stanford Encyclopedia of Philosophy*', url: 'https://plato.stanford.edu/entries/bergson/' },
];

export function ClockTime() {
  useEffect(() => { if (sharedTrip()) document.getElementById('trip')?.scrollIntoView({ block: 'start' }); }, []);
  return (
    <Article id="clock-time" sections={SECTIONS}>
      <p className="xp-lede">A clock divides time into equal pieces and counts them. But you don't live in pieces. You live through a passing that no clock shows. Which of the two is time?</p>
      <p>On 6 April 1922, in Paris, the philosopher Henri Bergson and the physicist Albert Einstein disagreed about this in public. Adam Frank, Marcelo Gleiser and Evan Thompson think that physics
        took the wrong lesson from it. This page gives their argument, and then tests it.</p>

      <Section id="feel" n={1} title="Ten seconds">
        <p>Start with a clock that you always carry.</p>
        <WhenNear minHeight={260}><TenSeconds /></WhenNear>
        <p>As a stopwatch, you are probably not very good. An hour in the dentist's chair, Thompson says, isn't like an hour with friends. So it is natural to say that the clock has the time and
          that you have a rough impression of it.</p>
        <p>But notice how you did it. You didn't look at anything. You felt the time go by.</p>
      </Section>

      <Section id="tune" n={2} title="One note at a time">
        <p>What does it take to feel that? Bergson's example was a tune.</p>
        <WhenNear minHeight={300}><Tune /></WhenNear>
        <p>Fast enough, and you hear a melody. Slow enough, and there are only notes. The notes are the same, in the same order. What is lost is the way that each one carries the last ones
          with it. When we recall a tune, Bergson wrote in 1889, we hear its notes "melting, so to speak, into one another".</p>
        <p>He called this <b>duration</b>. A clock, he pointed out, doesn't have it. At any moment, a pendulum is in one place. Its last swing is not there with it. Only someone who remembers the last
          swing can say that this is the second one.</p>
      </Section>

      <Section id="measure" n={3} title="Try to measure it">
        <p>So let's measure this passing. A lamp is about to come on for a while. How long is it on?</p>
        <WhenNear minHeight={400}><MeasureIt /></WhenNear>
        <p>You asked how long, and you got a length of candle, or an angle. Every clock does this. It has a part that moves or grows, and what you read is where that part has got to. (A digital clock only counts such movements for you.) You
          went to measure time, and what you measured was space.</p>
        <p>The obvious reply is that the candle only <i>stands for</i> the time: two centimeters to the hour. But how long is an hour? It is so much turning of a shadow, or of a hand. You can go from
          clock to clock like this, and at each one there is another place to look at.</p>
        <p>Now tick the box that keeps the moments that have gone, and light the lamp again. Without it there is only ever one dot, because the past ones are over. With it you get a row of dots, side by side,
          all there at once. That row can be counted and measured. But nothing in it passes. Bergson thought that we make this swap all day long without noticing: we lay time out as a line, and then
          take the line for the time.</p>
        <p>What does the line leave out? He had a way to show it. Suppose that a mischievous spirit made everything in the universe go twice as fast.</p>
        <Predict question="The lamp and the candle both run at double speed. How much candle burns while the lamp is on?"
          options={[{ label: 'Half as much' }, { label: 'Just as much', correct: true }, { label: 'Twice as much' }]}>
          The candle burns twice as fast, for half as long. Every other clock agrees with it, and no equation of physics would need changing.
        </Predict>
        <WhenNear minHeight={360}><FasterWorld /></WhenNear>
        <p>The reading is the same, and yet you saw the lamp go out sooner. That difference is what Bergson was after. The clocks count where things meet up: the lamp goes out just as the candle reaches a mark. What lies
          between one such meeting and the next never gets into the count. He thought that someone living there would sense it all the same, as a day with less in it.</p>
        <p>Would they? You were watching from outside, and nobody had sped <i>you</i> up. The people in there have brains that run twice as fast too. A critic can say that they would notice nothing at all, and that if
          no one could ever notice, there was no difference to miss. Bergson needs their experience to be something that doesn't speed up along with everything else. Is it?</p>
      </Section>

      <Section id="clocks" n={4} title="No shared now">
        <p>Now take the clock's side. Einstein found that clocks have a surprise of their own. Two flashes go off a long way apart, and for someone at home they happen at the same moment.</p>
        <Predict question="You fly past at half the speed of light. After allowing for how long the light took to reach you, do the two flashes happen at once?"
          options={[{ label: 'Yes: at once is at once' }, { label: 'No: one happens before the other', correct: true }]}>
          It isn't a trick of when the light arrives. For someone in motion, the flash ahead really does come first. Which far-away events count as "now" depends on how you are moving.
        </Predict>
        <WhenNear minHeight={320}><Flashes /></WhenNear>
        <p>This only happens to events too far apart for one to have caused the other. No one ever sees an effect come before its cause.</p>
        <p>It goes further. Send one of two twins on a long trip.</p>
        <WhenNear minHeight={420}><Twins /></WhenNear>
        <p>Notice that the figure draws the years as lines, so that you can compare their lengths. It is the same swap, and here it works wonderfully well.</p>
        <p>The traveler comes home younger. Yet nobody felt anything odd. Each twin lived through one birthday after another, and each year took a year. The difference shows only when they meet and
          compare.</p>
      </Section>

      <Section id="swap" n={5} title="The physicist's time">
        <p>So there are clock times, as many as there are ways to move. And there is the passing that everyone lives through. In 1922 Einstein's answer to Bergson was short: apart from the physicist's
          time there was only a psychological one. The philosopher's time didn't exist.</p>
        <p>Here is the swap, on the authors' account. We feel time pass. We build things that repeat, count them, and lay the counts out along a line. The counts turn out to obey beautiful laws. Then we say that the count is what time
          is, and that the passing is something the mind adds.</p>
        <p>They turn it around. The physicist's time is the one that comes second, they argue: a tool for describing changes that people can see and measure. "Clocks don't read themselves", as Thompson puts
          it. Even Einstein's definition of the time of an event begins with somebody noticing the event and the clock's hands together, in one now.</p>
        <p>As before, there is no quarrel with the physics. The mistake Thompson finds in Einstein is not leaving duration out of his theory. It is saying that what he had left out was less real.</p>
      </Section>

      <Section id="test" n={6} title="Is it a mistake?">
        <h3>The clocks won one</h3>
        <p>Bergson thought that the twins' different ages were only on paper. If he were right, clocks that had been on a trip would come home agreeing with those that hadn't.</p>
        <WhenNear minHeight={260}><Flights /></WhenNear>
        <p>He was wrong, and Thompson says so plainly. That should worry anyone who wants to correct physics from an armchair. The philosopher trusted the one passing that he was sure of, and the clocks
          showed that there isn't one passing for everybody.</p>
        <p>Thompson's reply is that Bergson was wrong about that, and right about something else. Nobody lives through a slowed-down year. Each twin lives only their own time, and it always passes. The
          difference exists only when someone compares. Duration can still come first. There are just many of it.</p>

        <h3>Is passing in the physics after all?</h3>
        <p>Here is one thing that the mind might not be adding.</p>
        <WhenNear minHeight={360}><Film /></WhenNear>
        <p>With one ball, forwards and backwards look alike, because the law it obeys is the same in both directions. With forty, you can tell. They started together on one side, and things that start in a
          special arrangement tend to leave it. A critic can say: there is your arrow of time, with nobody needed to feel it.</p>
        <p>The authors can answer that an arrow isn't a passing. The film has an order, from more arranged to less. It has that order when it is lying in its can, with nothing happening at all. That it
          is <i>playing</i>, that one frame is now and the last one has gone, is what physics doesn't mention.</p>
        <p>The critic has a last word here as well. If physics doesn't mention it, and clocks can't find it, and it makes no difference to anything they measure, then perhaps it is about us.</p>
        <Aside title="What the film leaves out">
          <p>The balls don't touch each other, only the walls. That keeps the film exactly reversible: turn every ball around at the end, and they all go back to where they began. Real gases have collisions,
            and the same thing holds for them in principle.</p>
        </Aside>
        <Stand />
        <p>In <a href="#/blind-spot/three-thermometers">three thermometers</a>, hands gave way to tubes, and nobody misses the hands. Is it the same with time? Or is there something about passing that no better
          clock could ever replace?</p>
      </Section>

      <Section id="trip" n={7} title="Your own trip">
        <p>Plan a trip, and choose who you would rather be.</p>
        <WhenNear minHeight={420}><Planner /></WhenNear>
        <Aside title="What the trips leave out">
          <p>The traveler turns around in no time at all, and gravity is left out. The clocks that flew in 1971 were affected by gravity as well as by speed: clocks run faster higher up. The predictions in that
            figure include both.</p>
        </Aside>
        <Sources works={WORKS}>
          <p>The authors' argument follows their 2019 essay and Thompson's essay of 2024 on the debate. Measuring time by reading off space, and the world at double speed, are Bergson's, from chapters 2 and 3 of <i>Time and Free Will</i>. The lamp and its four clocks, and the critic's reply about the
            double speed, are ours. We haven't read the book's chapter on time, so we don't know how it makes this point, or Bergson's <i>Duration and Simultaneity</i>. The film, and the
            answers put in each side's mouth where no name is given, are ours. The tune is by Beethoven.</p>
        </Sources>
      </Section>
    </Article>
  );
}
