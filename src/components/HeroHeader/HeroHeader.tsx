import { useSyncExternalStore } from 'react';
import DesktopHero from './DesktopHero';
import MobileHero from './MobileHero';

const MOBILE_QUERY = '(max-width: 767px)';

function subscribe(onChange: () => void) {
  const mql = window.matchMedia(MOBILE_QUERY);
  mql.addEventListener('change', onChange);
  return () => mql.removeEventListener('change', onChange);
}

const getSnapshot = () => window.matchMedia(MOBILE_QUERY).matches;
// The server has no viewport, so render nothing there and during hydration;
// React re-renders with the client snapshot right after hydrating.
const getServerSnapshot = () => null;

export default function HeroHeader() {
  const isMobile = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  if (isMobile === null) return null;

  return (
    <div id="hero" className="pt-2 bg-[#060b17]">
      {isMobile ? <MobileHero /> : <DesktopHero />}
    </div>
  );
}
