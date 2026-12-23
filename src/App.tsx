import { lazy, Suspense, useEffect, useState, type ComponentType } from 'react';
import { explorables, movedHash, routeOf, series } from './explorables/catalog';
import { ErrorBoundary } from './ui/ErrorBoundary';
import { FeedbackFooter, FeedbackLink } from './ui/Feedback';
import { Home, SeriesHome } from './ui/Home';
import { StaleBuildBanner } from './ui/StaleBuildBanner';
import { loadFresh } from './ui/staleBuild';
import { parseHash } from './ui/urlState';

/** Pages by the route in the URL hash (`#/<route>`), each loaded on demand (and the site reloaded if it was deployed again since). */
const routes: Record<string, ComponentType> = Object.fromEntries([
  ...series.map((s) => [s.id, () => <SeriesHome s={s} />]),
  ...explorables.map((e) => [routeOf(e), lazy(() => loadFresh(e.load).then((C) => ({ default: C })))])]);
const titles: Record<string, string> = Object.fromEntries([...series.map((s) => [s.id, s.title]), ...explorables.map((e) => [routeOf(e), e.title])]);

/** Sends an address from before a page joined its series on to the new one. */
function followMove() {
  const to = movedHash(window.location.hash);
  if (to) history.replaceState(null, '', to);
}
followMove();

export default function App() {
  // `visit` changes when the reader opens a link to the page they are already on with other settings in it
  // (a shared configuration), so the page starts again from that link
  const [{ page, visit }, setRoute] = useState(() => ({ page: parseHash().page, visit: 0 }));
  useEffect(() => {
    // (Pages rewrite their own address with history.replaceState, which doesn't fire this event)
    const onHash = () => {
      followMove();
      const next = parseHash();
      setRoute((prev) => (prev.page !== next.page ? { page: next.page, visit: 0 }
        : next.state !== null ? { page: prev.page, visit: prev.visit + 1 } : prev));
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = titles[page] ? `${titles[page]} · Explorables` : 'Explorables';
  }, [page]);

  // An address that names no page shows the home page
  const Current = routes[page] ?? Home;
  return (
    <>
      <header className="app-header">
        <h1><a href="#/" className="app-home">Explorables</a></h1>
        <span className="header-spacer" />
        <FeedbackLink className="tab app-feedback">Feedback</FeedbackLink>
      </header>
      <main>
        <ErrorBoundary resetKey={`${page}:${visit}`}>
          <Suspense fallback={<p className="muted" style={{ padding: 16 }}>Loading…</p>}>
            <Current key={`${page}:${visit}`} />
          </Suspense>
        </ErrorBoundary>
      </main>
      <FeedbackFooter />
      <StaleBuildBanner />
    </>
  );
}
