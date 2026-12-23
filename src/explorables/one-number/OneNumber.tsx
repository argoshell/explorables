// The Blind Spot, part 9 and last: Earth. Plan and choices: docs/blind-spot.md.

import { Article, Section } from '../../ui/Article';
import { Sources, type Work } from '../../ui/Sources';
import { useOpenAt } from '../../ui/useShared';
import { Aside, Predict, WhenNear } from '../../ui/widgets';
import { AEON, NAUTILUS } from '../blind-spot-works';
import { OWN } from './model';
import { AShare, Daisies, OneAmount, OwnRule, Stand } from './Seas';

const SECTIONS = [
  { id: 'amount', title: 'The most you can take' },
  { id: 'swap', title: 'A store of goods' },
  { id: 'daisies', title: 'A planet nobody runs' },
  { id: 'test', title: 'Do we need a new idea?' },
  { id: 'rule', title: 'Your own rule' },
  { id: 'end', title: 'The end of the series' },
];

const WORKS: Work[] = [
  NAUTILUS, AEON,
  { authors: 'P. A. Larkin', year: '1977', title: 'An epitaph for the concept of maximum sustained yield', venue: '*Transactions of the American Fisheries Society* 106(1): 1–11', url: 'https://doi.org/10.1577/1548-8659(1977)106%3C1:AEFTCO%3E2.0.CO;2' },
  { authors: 'C. Walters and J.-J. Maguire', year: '1996', title: 'Lessons for stock assessment from the northern cod collapse', venue: '*Reviews in Fish Biology and Fisheries* 6: 125–137', url: 'https://doi.org/10.1007/BF00182340' },
  { authors: 'A. J. Watson and J. E. Lovelock', year: '1983', title: 'Biological homeostasis of the global environment: the parable of Daisyworld', venue: '*Tellus B* 35(4): 284–289', url: 'https://doi.org/10.1111/j.1600-0889.1983.tb00031.x' },
  { authors: 'R. Hilborn and others', year: '2020', title: 'Effective fisheries management instrumental in improving fish stock status', venue: '*PNAS* 117(4): 2218–2224', url: 'https://doi.org/10.1073/pnas.1909726116' },
  { authors: 'World Meteorological Organization', year: '2022', title: 'Scientific Assessment of Ozone Depletion: 2022, Executive Summary', venue: 'GAW Report 278', url: 'https://csl.noaa.gov/assessments/ozone/2022/executivesummary/' },
];
const MORE: Work[] = [
  { authors: 'Wikipedia', year: '2026', title: 'Collapse of the Atlantic northwest cod fishery', venue: 'where our account of the cod comes from', url: 'https://en.wikipedia.org/wiki/Collapse_of_the_Atlantic_northwest_cod_fishery' },
  { authors: 'A. J. Wood and others', year: '2008', title: 'Daisyworld: a review', venue: '*Reviews of Geophysics* 46: RG1001', url: 'https://doi.org/10.1029/2006RG000217' },
];

export function OneNumber() {
  useOpenAt('rule', OWN);
  return (
    <Article id="one-number" sections={SECTIONS}>
      <p className="xp-lede">A sea full of fish makes more fish every year. If you take only what it makes, you could go on for ever. So how much is that? The question seems so sensible that it is easy to miss what it has already decided about the sea.</p>
      <p>Adam Frank, Marcelo Gleiser and Evan Thompson end their book with the Earth. They think that the climate crisis is, in part, what comes of a mistake about knowledge. This last page gives that argument, and then tests it.</p>

      <Section id="amount" n={1} title="The most you can take">
        <p>An empty sea makes no fish, and neither does a full one, where there is no room for more. In between, there is a most. In our sea it comes when the sea is half full. In an ordinary year it can then replace 7.5, if we call a full sea 100.</p>
        <p>But years aren't ordinary. In a bad one almost nothing grows, and in a good one twice as much as usual.</p>
        <Predict question="Twenty such seas are each fished at exactly 7.5 every year. After 100 years, how many still have fish?"
          options={[{ label: 'All of them' }, { label: 'About half', correct: true }, { label: 'None' }]}>
          Ten. It depends on luck: on how many bad years come close together.
        </Predict>
        <WhenNear minHeight={420}><OneAmount /></WhenNear>
        <p>The number was correct. It was the right average for a sea that doesn't exist, one where every year is the same. After a few bad years there are fewer fish, fewer fish make fewer young, and the catch is still 7.5.</p>
        <p>The "maximum sustainable yield" was a real goal of fishery science in the last century. In 1977 the biologist Peter Larkin wrote its epitaph. It put the fish at too much risk, he argued, and it left out the other creatures in the sea.</p>
      </Section>

      <Section id="swap" n={2} title="A store of goods">
        <p>Here is the swap, for the last time in this series. To work out a catch, you have to leave nearly everything out: the kelp, the whales, the weather, the town on the shore. What remains is an amount that goes up and down. That is a fair way to
          answer one question. Then the amount takes the place of the sea. It becomes what the sea <i>is</i>: a stock, which belongs to us, and from which we draw.</p>
        <p>Gleiser says that this is what the blind spot has done to our view of the whole planet. It made nature an object, whose only worth is as a pool of resources, and it let us think that taking from the pool has no consequences. To that he adds a
          belief in progress without end, driven by greed, in which every problem that we cause has a technical fix. Fixes might help, he says, but they won't solve the problem. We have forgotten that we belong to the thing we are using.</p>
        <p>Frank is careful to say that science isn't to blame. The powerful took it up because it works. But they took a philosophy along with it, of a nature that has nothing to do with us, because it was useful to them.</p>
      </Section>

      <Section id="daisies" n={3} title="A planet nobody runs">
        <p>What would another way of thinking look like? Frank points to parts of science that look at wholes: networks, information, complex systems. Here is a famous small example. In 1983 Andrew Watson and James Lovelock imagined a planet where nothing lives but
          daisies, some black and some white. Black ones soak up sunlight, and warm the ground around them. White ones send it back, and cool it. Both grow best at 22.5 °C.</p>
        <Predict question="The sun slowly becomes a third brighter. A bare planet would warm by about 20 degrees. What happens to the planet of daisies?"
          options={[{ label: 'It warms by about 20 degrees too' }, { label: 'It warms by about 10' }, { label: 'It cools a little', correct: true }]}>
          It cools a little. As it gets warmer the white daisies do better, and more of the light is sent back into space.
        </Predict>
        <WhenNear minHeight={600}><Daisies /></WhenNear>
        <p>No daisy knows the temperature of the planet, or cares about it. Yet the planet keeps itself comfortable. You can't find that by studying a daisy, or by treating the daisies as a stock of something. It belongs to the daisies and the sunlight and the
          ground together.</p>
        <p>And look at how it ends. For a long time the planet shows no strain at all. Then it warms a little, from about 20 degrees to 30. Then the sun gets one percent brighter, and it is another 30 degrees hotter, with almost nothing alive.</p>
      </Section>

      <Section id="test" n={4} title="Do we need a new idea?">
        <h3>A better number</h3>
        <p>Go back to the sea. Must we change our whole idea of nature to save it? Perhaps a better rule will do. Don't take the same amount every year. Count the fish, and take the same <i>share</i>.</p>
        <WhenNear minHeight={440}><AShare /></WhenNear>
        <p>This rule catches more, and no sea is lost, because in bad years the catch goes down by itself. The sea is still a stock here, and a number still runs it. And in the world such things have worked. Ray Hilborn and his colleagues found in 2020 that the fish
          stocks that are scientifically assessed, about half of the world's catch, are growing on average, and that stocks do worse where management is weaker. Since the gases that harm the ozone layer were phased out under the Montreal Protocol, it has begun to heal. It is expected to be
          back to where it was in 1980 by about 2040 over most of the world, and by about 2066 over the Antarctic.</p>
        <p>The authors' side can point to the second thing you found. The rule is only as good as the count. Off Newfoundland, the number of cod was badly overestimated for years, in part because better boats kept catches high while the fish ran out. In 1992 the
          fishery collapsed, and it was closed. Why was everyone so sure of the count? Because it is easy to trust a number when you have forgotten how it was made.</p>

        <h3>The daisies are a model too</h3>
        <p>The planet of daisies is a handful of equations. It leaves out as much as the sea of fish did, and critics have said that it behaves so well because of what was assumed. If one model misled us by leaving things out, why should this one be wiser?</p>
        <p>The reply is that the authors never asked for science without models. They ask that we remember what a model is for. This one shows that something is possible. It doesn't show that the Earth will look after us, and its sudden end suggests the opposite.</p>

        <h3>Was it philosophy?</h3>
        <p>Third, a mistake about knowledge seems a strange thing to blame for a hotter planet. People burn coal because it is cheap, and few of them have an opinion about objectivity. In 1986, well before the cod were gone, scientists said that the catch should be halved. It
          wasn't. That looks less like a blind spot than like looking away.</p>
        <p>The authors do name greed, and industry, under every kind of government. Their claim is that the philosophy made all this seem reasonable. That may be so. It is also hard to test: we have only one history, and can't run it again with other ideas in it.</p>
        <Stand />
      </Section>

      <Section id="rule" n={5} title="Your own rule">
        <p>Suppose that you may be wrong about the number of fish by half. What rule would you want?</p>
        <WhenNear minHeight={440}><OwnRule /></WhenNear>
        <Aside title="What this leaves out">
          <p>The sea has one kind of fish, all the same age, and no one fishing against the rules. A sea counts as empty once it is below 1% of full. The luck of the years differs between the twenty seas, but it is the same twenty every time, so that you can compare rules. The
            planet has no air, clouds or oceans. Its sun only ever brightens. If it dimmed again after the daisies died, they wouldn't come back at the same point. The black and white daisies and all the numbers are those of 1983.</p>
        </Aside>
      </Section>

      <Section id="end" n={6} title="The end of the series">
        <p>Nine pages, and each time the same move. A slope without friction, a temperature, the time on a clock, an electron, a universe, a list of what living things do, a map in the head, a color, a stock of fish. Each began with something that people met
          with, and left most of it out for good reasons. Each time, the authors warn, we are tempted to put what is left in the place of what we started from, and then to wonder where the rest went.</p>
        <p>Each time there was also something to be said on the other side. The slope with no friction does tell us about real slopes, and a better count does save fish. Whether the blind spot is a mistake at the heart of our picture of the world, or only a good
          warning for careless moments, is a question that we have tried to leave with you.</p>
        <Sources works={WORKS} more={MORE}>
          <p>The authors' argument follows their interview of 2024, where the Earth takes up only a few paragraphs. We haven't read their book's chapter on it, which will say much more. The fishery and the daisies are our examples, not theirs, and so are the replies for each side in the
            fourth part. Of the papers on fish we know only the abstracts, or what others say of them. We read the opening part of the ozone report. Our daisies follow the equations of 1983 as others have set them out.</p>
        </Sources>
      </Section>
    </Article>
  );
}
