// The Blind Spot, part 1: Galileo's frictionless plane, how a law is made from runs, and whether forgetting that is a mistake
// anyone makes. Plan and choices: docs/blind-spot.md.

import { useEffect } from 'react';
import { Article, Section } from '../../ui/Article';
import { Sources, type Work } from '../../ui/Sources';
import { Aside, Predict, WhenNear } from '../../ui/widgets';
import { BlindSpot } from './BlindSpot';
import { Grip, Ladder, Sandbox, Smoothing, Stand, Untried } from './figures';
import { Rolling } from './Rolling';
import { sharedSettings } from './settings';

const SECTIONS = [
  { id: 'eye', title: 'A gap you can\'t see' },
  { id: 'roll', title: 'Roll a ball' },
  { id: 'smooth', title: 'Smooth the board' },
  { id: 'swap', title: 'Make the swap' },
  { id: 'test', title: 'Is it a mistake?' },
  { id: 'sandbox', title: 'Your own slope' },
];

const SEP = '*Stanford Encyclopedia of Philosophy*';
const WORKS: Work[] = [
  { authors: 'A. Frank, M. Gleiser and E. Thompson', year: '2019', title: 'The blind spot', venue: '*Aeon*, 8 January',
    url: 'https://aeon.co/essays/the-blind-spot-of-science-is-the-neglect-of-lived-experience' },
  { authors: 'A. Frank, M. Gleiser and E. Thompson', year: '2024', title: '*The Blind Spot: Why Science Cannot Ignore Human Experience*', venue: 'MIT Press. Excerpt from Chapter 1, *Closer To Truth*, 8 March',
    url: 'https://closertotruth.com/news/book-excerpt-the-blind-spot-why-science-cannot-ignore-human-experience/' },
  { authors: 'A. Gefter, with A. Frank, M. Gleiser and E. Thompson', year: '2024', title: 'What science forgets', venue: '*Nautilus*, 23 May',
    url: 'https://nautil.us/what-science-forgets-604648' },
  { authors: 'G. Galilei', year: '1638', title: '*Dialogues Concerning Two New Sciences*', venue: 'Translated by H. Crew and A. de Salvio, 1914',
    url: 'https://galileoandeinstein.phys.virginia.edu/tns_draft/tns_160to243.html' },
  { authors: 'R. Frigg and S. Hartmann', year: '2025', title: 'Models in science', venue: SEP, url: 'https://plato.stanford.edu/entries/models-science/' },
  { authors: 'D. Zahavi', year: '2025', title: 'Edmund Husserl', venue: SEP, url: 'https://plato.stanford.edu/entries/husserl/' },
  { authors: 'X. Ling, E. H. Silson and R. D. McIntosh', year: '2021', title: 'Did you see it? A Python tool for psychophysical assessment of the human blind spot',
    venue: '*PLOS ONE* 16(11): e0254195', url: 'https://doi.org/10.1371/journal.pone.0254195' },
];
const MORE: Work[] = [
  { authors: 'A. Frank, M. Gleiser and E. Thompson', year: '2024', title: '*The Blind Spot: Why Science Cannot Ignore Human Experience*', venue: 'MIT Press',
    url: 'https://doi.org/10.7551/mitpress/13711.001.0001' },
  { authors: 'E. McMullin', year: '1985', title: 'Galilean idealization', venue: '*Studies in History and Philosophy of Science Part A* 16(3): 247–273',
    url: 'https://doi.org/10.1016/0039-3681(85)90003-2' },
  { authors: 'T. B. Settle', year: '1961', title: 'An experiment in the history of science', venue: '*Science* 133(3445): 19–23', url: 'https://doi.org/10.1126/science.133.3445.19' },
  { authors: 'A. Potochnik', year: '2017', title: '*Idealization and the Aims of Science*', venue: 'University of Chicago Press',
    url: 'https://doi.org/10.7208/chicago/9780226507194.001.0001' },
];

export function FrictionlessSlope() {
  // A link with settings in it is to the sandbox
  useEffect(() => { if (sharedSettings()) document.getElementById('sandbox')?.scrollIntoView({ block: 'start' }); }, []);
  return (
    <Article id="frictionless-slope" sections={SECTIONS}>
      <p className="xp-lede">Galileo worked out how a ball speeds up on a slope with nothing to hold it back. Nobody has ever built that slope, or seen one. So what is his law about?</p>
      <p>The physicists Adam Frank and Marcelo Gleiser and the philosopher Evan Thompson think the answer matters. Science, they argue, has a blind spot, and it is easiest
        to fall into just where science works best. This page builds their argument with a ball and a board, then tests it. It doesn't settle it: that is left to you.</p>

      <Section id="eye" n={1} title="A gap you can't see">
        <p>Start with a real blind spot: yours.</p>
        <BlindSpot />
        <p>Each eye has a patch with no light-sensing cells, where the optic nerve leaves. The patch is no secret, and yet you have probably gone all day without noticing it,
          because your visual system fills it in. What is missing doesn't look missing.</p>
        <p>That is the metaphor. The gap Frank, Gleiser and Thompson have in mind is <b>experience</b>: somebody looking, timing, feeling. Science can't do without it, they
          say, and yet it drops out of the picture science paints without leaving a hole. To see how that could happen, roll a ball.</p>
        <Aside title="How big is it?">
          <p>Typically about 6° wide and 7° high, centered some 16° out from where you are looking (Ling and others, 2021). On a screen 60 cm away that is a patch 6 or 7 cm wide.
            It varies between people, and this page can't tell how far away your eye is, so it reports your gap only as a share of the strip.</p>
        </Aside>
      </Section>

      <Section id="roll" n={2} title="Roll a ball">
        <p>Galileo describes a wooden board about twelve cubits long, with a groove lined with parchment "as smooth and polished as possible", and a bronze ball. He had no
          stopwatch. He let a thin jet of water run into a glass while the ball rolled, and weighed the water.</p>
        <Predict question="The ball starts from rest and keeps speeding up. How long should it take to cover the first quarter of the board?"
          options={[{ label: 'A quarter of the time for the whole' }, { label: 'Half of the time', correct: true }, { label: 'Three quarters of the time' }]}>
          Four times the distance takes twice the time. Galileo says he tried it a full hundred times, on every slope, and always found that distance goes as the square of the time.
          Try it by hand: your own runs should come out close to a half.
        </Predict>
        <WhenNear minHeight={420}><Rolling /></WhenNear>
        <p>Two things to notice. Your hand is part of the measurement: the time is in the glass because you put it there. And no two runs agree, though they don't disagree
          by much. Galileo reported less than a tenth of a pulse-beat between them.</p>
        <Aside title="What this simulation assumes">
          <p>A solid ball rolls without slipping, and a steady resistance holds it back. In the simulated runs, the resistance varies by about 30% from one run to the next, and each
            timing is off by about a tenth of a second. These numbers are ours, chosen to make a plausible board; Galileo gives none. We take a cubit as 0.58 m. A real
            groove touches the ball at its edges, which slows it a little more, and that is left out.</p>
          <p>The ball you time by hand has the average resistance every time, so the scatter in your runs is all yours.</p>
        </Aside>
      </Section>

      <Section id="smooth" n={3} title="Smooth the board">
        <p>The runs are slower than they might be, because the board holds the ball back. So polish it, and roll again. And again.</p>
        <p>Here <b>roughness</b> means how hard the board holds a rolling ball back, as a share of the force pressing the ball onto the board. At 4%, a ball wouldn't start to roll
          until the end was raised by about half a cubit. At 0%, the slightest tilt would do.</p>
        <WhenNear minHeight={420}><Smoothing /></WhenNear>
        <Predict question="Suppose you could go on polishing for ever. Would the ball ever take exactly the ideal time?"
          options={[{ label: 'Yes, once the board is smooth enough' }, { label: 'No, but it would get as close as you like', correct: true }]}>
          In this model every real board, however smooth, holds the ball back a little, so every ball is late. You may have seen dots land on the ideal line, or on the early side of
          it. Those balls were late too: it was the timing that was off.
        </Predict>
        <p>So the ideal is not one of the runs. It is where they are heading. Galileo knew this perfectly well. What is proved in the abstract, his spokesman admits,
          "will be different when applied in the concrete". To handle the matter scientifically, he says, "it is necessary to cut loose from these difficulties", and then to
          apply the results "with such limitations as experience will teach".</p>
      </Section>

      <Section id="swap" n={4} title="Make the swap">
        <p>Now go from your runs to the law, one step at a time. Each step sets something aside.</p>
        <WhenNear minHeight={420}><Ladder /></WhenNear>
        <p>At the last step the picture is clean, and nothing in it says that anything is missing. No ball, no board, no hand on the water.</p>
        <p>There is <b>nothing wrong with the climb</b>. Frank, Gleiser and Thompson are clear about that: this is how science works, and why it works. Models like the frictionless
          plane, they write, "are idealisations, not actual things in the world". They are useful, because they make predictions that people can check.</p>
        <p>The mistake, they argue, comes afterwards. We forget the climb. We take the law for what was there all along, and the runs for a smudged copy of it. Then experience,
          which every step started from and every check returns to, looks like something the law can do without. That is the blind spot.</p>
        <Aside title="Where the idea comes from">
          <p>The philosopher Edmund Husserl made a similar charge in the 1930s, and began it with Galileo: a method for studying nature came to be taken for what nature really is
            (Zahavi, 2025). In a 2024 interview, Thompson gives temperature as an example. It starts from feeling hot and cold, and ends in thermodynamics. That is as it should be,
            he says; the trouble is the forgetting.</p>
        </Aside>
      </Section>

      <Section id="test" n={5} title="Is it a mistake?">
        <p>That is the argument. Here are three ways to push on it.</p>

        <h3>The law knows things you haven't seen</h3>
        <p>If the law is only a tidied record of runs, it should have nothing to say where nobody has rolled a ball. The board has been tried with its end raised by 1, 1.5 and
          2 cubits. Pick another height.</p>
        <WhenNear minHeight={400}><Untried /></WhenNear>
        <p>A critic can say: that is no accident. The law does so well on new slopes because it has hold of something real, which was there before anybody looked.</p>
        <p>The authors can answer: we never denied that it predicts. That is what makes a model good. But you found out that it was right by rolling balls and looking. Getting
          from "it works" to "this is how things are, apart from anyone's experience" takes a further step, and the balls don't take it for you.</p>

        <h3>Which ideal?</h3>
        <p>So far "no friction" has meant that nothing holds the ball back. But friction does a second job: it grips the ball and turns it. Take that away as well.</p>
        <p><b>Grip</b> is the most the surface can drag on something before it slips, again as a share of the force pressing it onto the board. Think of a brick on the same board: with 10% grip,
          it would stay put until the end was raised by about 1.2 cubits. With 0%, it would slide at the slightest tilt.</p>
        <WhenNear minHeight={400}><Grip /></WhenNear>
        <p>On a slope with truly no friction, a ball doesn't roll. It slides, and gets there sooner. The curve your runs were heading for was not the frictionless slope. It was a slope
          that grips the ball well enough to turn it, and doesn't hold it back at all.</p>
        <p>The authors could take this as a point for them: somebody has to choose what to set aside, so the ideal is partly our doing. The critic could take it too: once you have
          chosen, it isn't up to you what happens next. That a ball with no grip slides, and by how much it wins, is something you find out.</p>

        <h3>Does anyone really make this mistake?</h3>
        <p>Not Galileo, on the evidence of what you have read. And an engineer who uses a frictionless model knows how to put the friction back. Philosophers call this kind of model a
          Galilean idealization, and one common view is that such models can be corrected step by step, just as you stepped back down from the law. If scientists keep track of the way
          back, what have they forgotten?</p>
        <p>The authors' answer is that the mistake isn't in the practice of science but in a philosophy that gets attached to it. They think that philosophy is so common, among scientists
          as well as everyone else, that it passes for what science says (Frank and others, 2024). Thompson's
          example is the claim that physics shows free will to be an illusion: that, he says, treats a model with infinite precision as if it were the universe. And not every
          idealization can be undone. Some philosophers argue that there are models that fall apart if you try to put back what was left out.</p>
        <p>So part of the question is one of fact: how often do people take the model for the world? This page can't tell you that.</p>
        <Stand />
        <p>If you can feel the pull of more than one of these, you are in good company. The disagreement is old, and it is still open.</p>
      </Section>

      <Section id="sandbox" n={6} title="Your own slope">
        <p>Here is everything at once. Try a rough board and a careful hand, then a perfect board and a shaky one. When all you have is the dots, can you tell which is which?</p>
        <WhenNear minHeight={420}><Sandbox /></WhenNear>
        <Sources works={WORKS} more={MORE}>
          <p>The account of the authors' argument follows their 2019 essay, the 2024 interview and a published excerpt from the book's first chapter. We
            haven't used the rest of the book. The quotations from Galileo are from the Third and
            Fourth Days of the <i>Two New Sciences</i> (national edition, pages 212 and 274 to 276). The blind-spot figure, the steps of the climb, the point about grip and
            the answers put in each side's mouth are ours.</p>
        </Sources>
      </Section>
    </Article>
  );
}
