// The Blind Spot, part 4: matter, and what quantum physics says about it before anyone looks. Plan and choices: docs/blind-spot.md.

import { Article, Section } from '../../ui/Article';
import { Sources, type Work } from '../../ui/Sources';
import { useOpenAt } from '../../ui/useShared';
import { Aside, Predict, WhenNear } from '../../ui/widgets';
import { AEON } from '../blind-spot-works';
import { BENCH } from './model';
import { Bench, OneAtATime, WhichPath } from './Screens';
import { FourStories, Game, Stand } from './Stories';

const SECTIONS = [
  { id: 'dots', title: 'One at a time' },
  { id: 'path', title: 'Which way?' },
  { id: 'stories', title: 'Four stories' },
  { id: 'swap', title: 'The missing thing' },
  { id: 'test', title: 'Is it about us?' },
  { id: 'bench', title: 'Your own two paths' },
];

const WORKS: Work[] = [
  AEON,
  { authors: 'A. Tonomura, J. Endo, T. Matsuda, T. Kawasaki and H. Ezawa', year: '1989', title: 'Demonstration of single-electron buildup of an interference pattern', venue: '*American Journal of Physics* 57(2): 117–120', url: 'https://doi.org/10.1119/1.16104' },
  { authors: 'B. Hensen and others', year: '2015', title: 'Loophole-free Bell inequality violation using electron spins separated by 1.3 kilometres', venue: '*Nature* 526: 682–686', url: 'https://arxiv.org/abs/1508.05949' },
  { authors: 'W. Myrvold, M. Genovese and A. Shimony', year: '2024', title: 'Bell\'s theorem', venue: '*Stanford Encyclopedia of Philosophy*', url: 'https://plato.stanford.edu/entries/bell-theorem/' },
  { authors: 'W. Myrvold', year: '2022', title: 'Philosophical issues in quantum theory', venue: '*Stanford Encyclopedia of Philosophy*', url: 'https://plato.stanford.edu/entries/qt-issues/' },
  { authors: 'R. Healey', year: '2026', title: 'Quantum-Bayesian and pragmatist views of quantum theory', venue: '*Stanford Encyclopedia of Philosophy*', url: 'https://plato.stanford.edu/entries/quantum-bayesian/' },
];
const MORE: Work[] = [
  { authors: 'B.-G. Englert', year: '1996', title: 'Fringe visibility and which-way information: an inequality', venue: '*Physical Review Letters* 77: 2154–2157', url: 'https://doi.org/10.1103/PhysRevLett.77.2154' },
  { authors: 'C. Philippidis, C. Dewdney and B. J. Hiley', year: '1979', title: 'Quantum interference and the quantum potential', venue: '*Il Nuovo Cimento B* 52: 15–28', url: 'https://doi.org/10.1007/BF02743566' },
];

export function BeforeYouLook() {
  useOpenAt('bench', BENCH);
  return (
    <Article id="before-you-look" sections={SECTIONS}>
      <p className="xp-lede">A stone is there whether or not anyone looks at it. Stones are made of electrons, among other things. So are electrons there, somewhere definite, before anyone looks?</p>
      <p>Physicists have one theory of electrons. It has passed every test, and they don't agree about what it says is there. Adam Frank, Marcelo Gleiser and Evan Thompson think that this disagreement tells us
        something. This page gives their argument, and then tests it.</p>

      <Section id="dots" n={1} title="One at a time">
        <p>Send electrons toward a screen, with two ways to get there. Send them slowly, so that each has landed before the next one leaves.</p>
        <Predict question="After a thousand electrons, what will the dots look like?"
          options={[{ label: 'Two heaps, one for each path' }, { label: 'One smooth heap' }, { label: 'Many bands, with gaps between', correct: true }]}>
          Bands. Waves make bands when they come by two ways, because they add up in some places and cancel in others. But these electrons came one by one, and each made one dot.
        </Predict>
        <WhenNear minHeight={360}><OneAtATime /></WhenNear>
        <p>Akira Tonomura and his colleagues filmed this happening with real electrons in 1989. The first few dots seem to fall anywhere. The bands come slowly, as if each electron knew about both paths.</p>
      </Section>

      <Section id="path" n={2} title="Which way?">
        <p>So which path did each one take? Put a detector there and find out.</p>
        <WhenNear minHeight={340}><WhichPath /></WhenNear>
        <p>Learn the path every time, and there are no bands left. Learn nothing, and they are perfect. In between, it is a strict trade: the more there is to know about the path, the fainter the bands. You
          can have an electron that took one path, or an electron that makes bands. Not both at once.</p>
        <Aside title="Does somebody have to look?">
          <p>No. The bands go if the detector could tell, even when nobody ever reads it. "Looking" is a misleading word for what is really a physical arrangement. Keep that in mind for the last part of the page.</p>
        </Aside>
      </Section>

      <Section id="stories" n={3} title="Four stories">
        <p>The theory's central object is a wave. It gives the odds of every dot, and gets them right. But it is spread over the whole screen until there is a dot, and then there is one dot. What happened in
          between? This is called the measurement problem. Here are four answers that the authors discuss.</p>
        <WhenNear minHeight={460}><FourStories /></WhenNear>
        <p>In every one, the dots on the screen come out exactly the same. No run of this experiment can tell you which story to believe.</p>
        <Aside title="What is drawn, and what is left out">
          <p>The lines for hidden variables are computed from David Bohm's theory, for two narrow packets of wave that spread and overlap. They bunch up into the bands by themselves. The wave's brightness is
            adjusted at each height, so that you can see its shape.</p>
          <p>There are other stories, and versions of these four. In one family, the wave really does collapse now and then, by a law of its own. That one could be told apart from the rest by experiment.</p>
        </Aside>
      </Section>

      <Section id="swap" n={4} title="The missing thing">
        <p>Physics, on the usual picture, tells us what the world is made of when we are not in it. Matter is solid ground. Everything else, including you, is to be explained by it.</p>
        <p>The authors say that this picture gets its confidence from an older idea of matter: little lumps that are simply there. Look for the lump in quantum physics, and what you find instead is a wave of odds, a
          setup, and a dot. In some of the stories, the theory describes how matter behaves when we deal with it, and not how it is apart from that.</p>
        <p>Other stories do keep a world that is there without us. The price, the authors point out, is adding things that no one can observe: whole parallel universes, for example. And nothing in the experiments
          makes us pay it.</p>
        <p>So here is the swap. We start with dots, in a laboratory, seen by someone. We build a theory that gives their odds. Then we take one picture of what is behind the dots and call it the real world, and the
          seeing of dots becomes the thing that needs explaining. The authors don't pick one of the four stories as the right one. Their point is that anyone who says that physics has shown the world to be nothing but matter
          should be able to say what matter is. Physicists don't agree on that.</p>
      </Section>

      <Section id="test" n={5} title="Is it about us?">
        <h3>Maybe the electrons just carry the answers</h3>
        <p>Here is the plainest objection. Perhaps each electron has a definite answer ready for anything that we might ask it, and the odds are only our ignorance. That can be tested, with a game.</p>
        <p>Ann and Ben are kept apart. Each is asked "red?" or "blue?", by the toss of a coin, and says yes or no. They win if their answers are the same. But if both were asked "blue?", they win if their answers
          are different. They can agree on any plan beforehand.</p>
        <WhenNear minHeight={420}><Game /></WhenNear>
        <p>No plan does better than three in four. Now let each of them hold one of a pair of electrons that were prepared together, and answer by measuring it. In 2015, with the electrons 1.3 kilometers apart, they won
          about 80% of the time. If each electron had carried a plan with it, and nothing passed between them, that would be very hard to explain.</p>
        <p>This is on the authors' side, up to a point. The dots were not simply waiting to be found. But look at what it takes to escape: you can keep an electron that is always somewhere definite, as Bohm did, if you
          let the two influence each other at a distance. The game rules out the cheap version of a world without us. It doesn't rule out every version.</p>

        <h3>A detector isn't a person</h3>
        <p>The second objection is about the word "us". What spoils the bands is a detector, and a detector is a thing. A stray molecule of air will do. So even if matter has no definite properties apart from what it
          meets, a critic can say, what it meets is more matter. Experience hasn't come into it.</p>
        <p>The authors can reply that the detector is described by the same theory. Treat it as matter, and it gets a wave of its own, spread over both results. Something still has to be the place where there is one
          result and not two. In every experiment so far, that place has been somebody's experience of a dot. The critic can answer that this shows only where we stand when we check.</p>

        <h3>We don't know yet</h3>
        <p>The third is the simplest. That people disagree about something doesn't show that there is no answer. It may show that they haven't found it. The authors argue from four live stories to the end of
          certainty about matter. That much seems fair. Getting from there to a place for experience at the bottom of things takes another step.</p>
        <Stand />
      </Section>

      <Section id="bench" n={6} title="Your own two paths">
        <p>Move the paths closer together, and the bands spread out. See how many electrons it takes before you would bet on a pattern.</p>
        <WhenNear minHeight={360}><Bench /></WhenNear>
        <Aside title="What the bench leaves out">
          <p>The electrons are drawn from the odds that quantum theory gives for an ideal setup: two equal paths, and a detector that disturbs nothing except what it must. The trade between path and bands is the limit
            found by Berthold-Georg Englert in 1996. A real detector can do worse, but not better.</p>
        </Aside>
        <Sources works={WORKS} more={MORE}>
          <p>The authors' argument follows their 2019 essay. We haven't read their book's chapter on matter. The costs listed for each story go beyond what the essay says, and the replies made for each side in the
            last part are ours. For Tonomura's and Hensen's experiments we read the abstracts.</p>
        </Sources>
      </Section>
    </Article>
  );
}
