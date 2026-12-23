// The Blind Spot, part 2: how temperature was made out of hot and cold, and whether it replaced them. Plan and choices:
// docs/blind-spot.md.

import { useEffect } from 'react';
import { Article, Section } from '../../ui/Article';
import { Sources, type Work } from '../../ui/Sources';
import { Aside, Predict, WhenNear } from '../../ui/widgets';
import { Agree, Mixtures, Sandbox, Stand, Touch } from './Climb';
import { sharedSettings } from './settings';
import { MakeOne, NearIce, SameTub, TwoHands } from './Tubes';

const SECTIONS = [
  { id: 'hands', title: 'Two hands, one bowl' },
  { id: 'tube', title: 'Trust a tube instead' },
  { id: 'three', title: 'The tubes disagree' },
  { id: 'climb', title: 'Climb anyway' },
  { id: 'swap', title: 'Kick away the ladder' },
  { id: 'test', title: 'Is it a mistake?' },
  { id: 'sandbox', title: 'Your own marks' },
];

const WORKS: Work[] = [
  { authors: 'A. Frank, M. Gleiser and E. Thompson', year: '2024', title: '*The Blind Spot: Why Science Cannot Ignore Human Experience*', venue: 'MIT Press. Excerpt from Chapter 1, *Closer To Truth*, 8 March',
    url: 'https://closertotruth.com/news/book-excerpt-the-blind-spot-why-science-cannot-ignore-human-experience/' },
  { authors: 'A. Gefter, with A. Frank, M. Gleiser and E. Thompson', year: '2024', title: 'What science forgets', venue: '*Nautilus*, 23 May',
    url: 'https://nautil.us/what-science-forgets-604648' },
  { authors: 'J. Bain', year: 'undated', title: '*Inventing Temperature*, Chapter 2', venue: 'Lecture notes on Chang (2004), New York University',
    url: 'https://research.engineering.nyu.edu/~jbain/heat/Lectures/02.ChangChap2.pdf' },
  { authors: 'J. Locke', year: '1690', title: '*An Essay Concerning Humane Understanding*', venue: 'Book II, Chapter VIII, section 21', url: 'https://www.gutenberg.org/ebooks/10615' },
  { authors: 'W. Thomson (Lord Kelvin)', year: '1848', title: 'On an absolute thermometric scale', venue: '*Philosophical Magazine*, October',
    url: 'https://zapatopi.net/kelvin/papers/on_an_absolute_thermometric_scale.html' },
  { authors: 'D. Filingeri, H. Zhang and E. A. Arens', year: '2017', title: 'Characteristics of the local cutaneous sensory thermoneutral zone', venue: '*Journal of Neurophysiology* 117(4): 1797–1806',
    url: 'https://doi.org/10.1152/jn.00845.2016' },
  { authors: 'G. S. Kell', year: '1975', title: 'Density, thermal expansivity, and compressibility of liquid water from 0 to 150 °C', venue: '*Journal of Chemical & Engineering Data* 20: 97–105',
    url: 'https://doi.org/10.1021/je60064a005' },
];
const MORE: Work[] = [
  { authors: 'H. Chang', year: '2004', title: '*Inventing Temperature: Measurement and Scientific Progress*', venue: 'Oxford University Press', url: 'https://doi.org/10.1093/0195171276.001.0001' },
];

const RUNGS = [
  { name: 'Hands', by: 'nothing but feeling', fixes: 'nothing yet, and two hands can disagree' },
  { name: 'A tube', by: 'hands, which say it rises as things get warmer', fixes: 'the hands, about the middle bowl' },
  { name: 'Mixtures', by: 'tubes, and a guess about water', fixes: 'tubes of alcohol and water' },
  { name: 'Air', by: 'agreement between thermometers', fixes: 'mercury, which depends on its glass' },
  { name: 'Kelvin\'s scale', by: 'a theory of heat, tested with air thermometers', fixes: 'air, by not depending on any one substance' },
];

export function ThreeThermometers() {
  // A link with settings in it is to the sandbox
  useEffect(() => { if (sharedSettings()) document.getElementById('sandbox')?.scrollIntoView({ block: 'start' }); }, []);
  return (
    <Article id="three-thermometers" sections={SECTIONS}>
      <p className="xp-lede">Put three thermometers in one tub of warm water: one filled with mercury, one with alcohol, one with water. They read 50, 44 and 26. Which one is right? And how
        would you find out, if you didn't already have a thermometer you trust?</p>
      <p>Somebody had to answer that. Temperature began as a feeling of hot and cold, and ended as a number that seems to need nobody to feel it. The physicists Adam Frank and Marcelo Gleiser
        and the philosopher Evan Thompson use it as an example of what they call science's blind spot. This page follows the climb from feeling to number, gives their argument, and then
        tests it.</p>

      <Section id="hands" n={1} title="Two hands, one bowl">
        <p>Start with the oldest instrument. You can do this one at a sink: hold one hand in cool water and the other in comfortably warm water for a minute. Then put both in the same bowl of
          lukewarm water.</p>
        <WhenNear minHeight={330}><TwoHands /></WhenNear>
        <p>One bowl, and two answers. The philosopher John Locke put it like this in 1690: "the same water, at the same time, may produce the idea of cold by one hand and of heat by the
          other". The water can't be both. So, he argued, the warmth you feel is not in the water.</p>
        <Aside title="How hands really work">
          <p>The figure's hands follow a simple rule: whatever a hand is used to feels like nothing, and anything hotter or colder feels warm or cold. For palms that is roughly right. When
            patches of skin on the palm were first cooled or warmed, the point that felt neither warm nor cold moved with them, between about 27 and 35 degrees (Filingeri and others,
            2017). We haven't found a measurement for whole hands in bowls, so the figure shows only which way each hand errs.</p>
        </Aside>
      </Section>

      <Section id="tube" n={2} title="Trust a tube instead">
        <p>A liquid in a glass tube rises when your hand says it is getting warmer. Unlike your hand, it doesn't seem to care where it has just been. Turn it into a thermometer.</p>
        <WhenNear minHeight={360}><MakeOne /></WhenNear>
        <p>Notice what the tube bought you, and what it didn't. People can now agree on a number. But they agree by <b>looking</b>, which is one more thing people do. And you trusted the
          tube in the first place because it went up when your hands said "warmer".</p>
      </Section>

      <Section id="three" n={3} title="The tubes disagree">
        <p>You didn't have to choose that liquid. Make three thermometers in the same way, with mercury, alcohol and water, each marked 0 in melting ice and 100 in boiling water.</p>
        <Predict question="You warm a tub until the mercury reads 50. What does the water thermometer read?"
          options={[{ label: 'About 26', correct: true }, { label: '50, since they share both marks' }, { label: 'About 74' }]}>
          Water swells very little when it is cool, and more and more as it gets hot. So halfway between the marks for the mercury is only a quarter of the way for the water.
        </Predict>
        <WhenNear minHeight={420}><SameTub /></WhenNear>
        <p>Whichever one you trust comes out straight, and the others look bent. The plot can't tell you which is right, because it has nothing to measure with except thermometers. You
          can't look up the true temperature, either: anything you looked it up in was measured with one.</p>
        <p>But you aren't quite helpless. Watch the water one just above ice.</p>
        <WhenNear minHeight={330}><NearIce /></WhenNear>
        <p>It goes <i>down</i> as the tub warms, and later gives the same number for two tubs that a hand can tell apart. That rules it out, at least near freezing. And it was a
          hand, the instrument we had just given up on, that caught it.</p>
        <Aside title="Where the readings come from">
          <p>The three readings are from a table in Hasok Chang's history of thermometers (2004), as copied in lecture notes by Jonathan Bain. We calculate the water thermometer from the
            density of water (Kell, 1975) in a glass tube that also expands a little. It comes within about a degree of the table. The alcohol curve is drawn to fit the table's 44, and is within about a
            degree of its other readings. We treat mercury as exactly right on today's scale, which it nearly is over this range.</p>
          <p>Alcohol boils at about 78 degrees, so to get to 100 its tube has to be sealed. Water would crack its tube by freezing, given the chance.</p>
        </Aside>
      </Section>

      <Section id="climb" n={4} title="Climb anyway">
        <p>Could there be a tub whose temperature you know without a thermometer? In 1772 Jean-André De Luc made one by mixing. Equal parts of water at 0 and at 100, he reasoned, must
          make 50.</p>
        <Predict question="What does De Luc have to take for granted?"
          options={[{ label: 'That mercury expands evenly' }, { label: 'That warming water takes the same heat for every degree', correct: true }, { label: 'Nothing: half of 100 is 50' }]}>
          If the degrees near boiling took more heat than those near freezing, the two halves wouldn't meet in the middle. You could check whether they do, but you would
          need a thermometer.
        </Predict>
        <WhenNear minHeight={360}><Mixtures /></WhenNear>
        <p>On his assumption, mercury wins. On another one, alcohol does. John Dalton said as much in 1808: until that point is settled, he wrote, it is "of little use" to mix water in search of
          the true middle.</p>
        <p>In the 1840s Henri Victor Regnault asked for less. Never mind which thermometer is true. A good kind should at least <b>agree with itself</b>: build it in different ways, and it should give the
          same number for the same tub.</p>
        <WhenNear minHeight={400}><Agree /></WhenNear>
        <p>Mercury fails. By 350 degrees, two mercury thermometers that differ only in their glass are 6.5 degrees apart. Air passes: thin it, and it still agrees to within 0.3. But not every
          gas agrees with air, so it isn't simply that gases know best.</p>
        <p>Then in 1848 William Thomson, later Lord Kelvin, proposed a scale defined by how much work heat can do as it passes from hot to cold. It doesn't depend on the properties of any
          particular substance. The definition has been reworked since, but that is the ladder's top: a temperature that belongs to no liquid, no gas and no hand.</p>
        <h3>The ladder so far</h3>
        <ol>
          {RUNGS.map((r) => <li key={r.name}><b>{r.name}.</b> Stands on {r.by}. Corrects {r.fixes}.</li>)}
        </ol>
        <p>Every rung is held up by the one below, and then puts it right. Chang calls this kind of progress <b>epistemic iteration</b>. Nobody ever had a sure place to start, and it
          worked anyway.</p>
      </Section>

      <Section id="swap" n={5} title="Kick away the ladder">
        <p>From the top, the view is splendid. Temperature, we now say, is how vigorously molecules move. The bowl had one temperature all along; the hands were muddled. Hot and cold are
          only how it seems to us.</p>
        <p>This is where Frank, Gleiser and Thompson stop us. They have no quarrel with the climb. Starting from the feeling of hot and cold and ending with thermodynamics is, Thompson says,
          essential to science. The trouble is what is said at the top: that the number is what is real, and the feeling is mere appearance.</p>
        <p>That has it backwards, they argue. The number was made from the feeling, step by step, and every step was checked by somebody's senses. It is a superb tool for describing and
          predicting. But to take the tool for the world, and then to call the experience it was made from an illusion, is to forget how you got there. In the interview, Thompson calls that
          forgetting the blind spot.</p>
      </Section>

      <Section id="test" n={6} title="Is it a mistake?">
        <p>Three ways to push on it.</p>

        <h3>The number beat the hands</h3>
        <p>Go back to the middle bowl. The hands said "cold" and "warm", and the tube said "the same". We believe the tube, and we are right to. A critic can say: that settles which of them is in touch
          with the water. How something was discovered is one thing, and what it is, is another. You may climb up a ladder that you don't need once you are there.</p>
        <p>The authors can answer: the tube didn't beat experience. It beat two experiences with a great many others: everyone who looks at it, on any day, and finds that it hangs together.
          Take all of those away, and what would be left to say that the tube was right?</p>

        <h3>Nobody told the gases to agree</h3>
        <p>If temperature were only a tool of ours, you might expect it to do as it's told. Mercury didn't. Air at different pressures agreed without being asked to. A critic can say
          that this is what finding something feels like.</p>
        <p>The authors needn't deny it. Something answers when we ask, and it often says no. But we wrote the question. It was Regnault who decided that agreeing with itself is what a good
          thermometer does, and it was other people who decided that a gas that strays is the odd one out, rather than air.</p>

        <h3>Were the hands wrong?</h3>
        <p>One more experiment. In a cool room, touch something metal, then something wooden.</p>
        <Predict question="Both have been in the room all day. Which one is colder?"
          options={[{ label: 'The metal' }, { label: 'The wood' }, { label: 'Neither: a thermometer reads the same on both', correct: true }]}>
          They are at the temperature of the room. Metal feels colder because it draws the heat out of your hand faster.
        </Predict>
        <WhenNear minHeight={330}><Touch /></WhenNear>
        <p>So the hand makes a poor thermometer. But look at what it gets right. In a room at 20 degrees, the metal really does bring your skin to about 22, and the wood only to about 29.
          If what you need to know is what this thing will do to <i>you</i>, the hand has the answer, and the thermometer doesn't. Calling the feeling an illusion supposes that it was
          trying to report the temperature.</p>
        <p>The critic has a reply here too. We know all this because physics tells us how heat moves. It is the view from the top of the ladder that explains the hand, and not the other way
          round.</p>
        <Aside title="How the skin's temperature is worked out">
          <p>Just after two large objects touch, the place where they meet settles at a temperature between them, nearer to whichever gives and takes heat more readily. We use typical
            values of that property (<a href="https://en.wikipedia.org/wiki/Thermal_effusivity">thermal effusivity</a>): 1.0 for skin, 7.2 for stainless steel and 0.5 for pine. A thin spoon soon warms up, so this holds only for the first
            moments. The words for how it feels are ours, set by how far the skin moves from 33 degrees.</p>
        </Aside>
        <Stand />
        <p>In <a href="#/blind-spot/frictionless-slope">the frictionless slope</a>, the ideal was known, and every run fell short of it. Here nobody ever held the right answer up against the
          thermometers. Does that make you more inclined to think that temperature was found, or that it was made? Or is that the wrong choice to offer?</p>
      </Section>

      <Section id="sandbox" n={7} title="Your own marks">
        <p>Nothing forced anyone to use ice and boiling water. Mark the three thermometers in two other tubs, and see where they agree. Can you make them agree everywhere?</p>
        <WhenNear minHeight={460}><Sandbox /></WhenNear>
        <Aside title="Is there a best pair of marks?">
          <p>It depends on what you want. Move the marks together, say to 45 and 55, and the three agree almost perfectly between them. But that is a small part of the range, and in the other tubs they come apart by as much as 25 degrees.
            If you want the smallest disagreement anywhere from ice to boiling, the best marks are at about 12 and 84. That cuts the worst of it in half, from 24 degrees to 12. No pair of marks gets rid of it, because the liquids really do swell in different
            ways.</p>
          <p>So even "best" has to be decided by somebody. The marks can't tell you whether to care about the middle or about the ends.</p>
        </Aside>
        <Sources works={WORKS} more={MORE}>
          <p>The authors' argument is taken from the published excerpt and the interview, where temperature is a brief example. We haven't read the rest of the book, and don't know how
            closely its own chapter on abstraction follows this story. We haven't read Chang's book either: its tables and the quotation from Dalton come from Bain's lecture notes. De Luc's readings
            are converted from his scale of 80 degrees. The answers put in each side's mouth, and the point about the hand and the metal, are ours.</p>
        </Sources>
      </Section>
    </Article>
  );
}
