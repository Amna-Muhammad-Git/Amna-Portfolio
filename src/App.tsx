import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import rawPortfolio from './data/portfolio.json';
import type { PortfolioData } from './types/portfolio';
import { storybookAudio } from './utils/audio';
import { preloadBookAssets } from './utils/assets';
import { GlitterCanvas, type GlitterHandle } from './components/GlitterCanvas';
import { SoundToggle } from './components/SoundToggle';
import { LampToggle } from './components/LampToggle';
import { Room, type RoomSceneMode } from './components/Room';
import { Book } from './components/Book';

const portfolio = rawPortfolio as PortfolioData;
const TOTAL_PAGES = 6;

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

export function App() {
  const reducedMotion = usePrefersReducedMotion();
  const glitterRef = useRef<GlitterHandle | null>(null);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const syncVisibility = () => document.documentElement.classList.toggle('background-motion-paused', document.hidden);
    syncVisibility();
    document.addEventListener('visibilitychange', syncVisibility);
    return () => {
      document.removeEventListener('visibilitychange', syncVisibility);
      document.documentElement.classList.remove('background-motion-paused');
    };
  }, []);

  // Decoupled state: lampOn and bookOpen are independent!
  const [lampOn, setLampOn] = useState(false);
  const [bookOpen, setBookOpen] = useState(false);
  const [isOpeningRoom, setIsOpeningRoom] = useState(false);

  const [pageIndex, setPageIndex] = useState(0);
  const [direction, setDirection] = useState<'forward' | 'back'>('forward');
  const [hasTurnedOnce, setHasTurnedOnce] = useState(false);
  const [hasTurnedOffManually, setHasTurnedOffManually] = useState(false);
  const [hasCompletedBook, setHasCompletedBook] = useState(false);
  const [muted, setMuted] = useState(false);
  // Persists across page turns and book closing for the entire session (no localStorage)
  const [bookmarkPos, setBookmarkPos] = useState({ x: 0, y: 0 });

  const clearScheduled = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearScheduled();
  }, []);

  const handleToggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    storybookAudio.setMuted(nextMuted);
  };

  // ONLY clicking the lamp (or top-left lamp toggle) changes lampOn
  const handleToggleLamp = useCallback(() => {
    storybookAudio.unlock();
    storybookAudio.preloadAllAfterUnlock();
    storybookAudio.play('lampClick');

    if (lampOn) {
      setHasTurnedOffManually(true);
      setLampOn(false);
      return;
    }

    storybookAudio.play('chime', 140);
    setLampOn(true);

    // Spawn 20-30 sparkles rising directly from the closed book position
    const bookEl = document.querySelector('.book-cover-label');
    if (bookEl) {
      const rect = bookEl.getBoundingClientRect();
      const ox = (rect.left + rect.width / 2) / window.innerWidth;
      const oy = rect.top / window.innerHeight;
      glitterRef.current?.spawnLampSparkles(ox, oy);
    } else {
      glitterRef.current?.spawnLampSparkles(0.78, 0.78);
    }

    preloadBookAssets();
  }, [lampOn]);

  // Opening the book NEVER changes lampOn
  const handleOpenBook = useCallback(() => {
    if (!lampOn || bookOpen || isOpeningRoom) return;
    clearScheduled();

    storybookAudio.unlock();
    storybookAudio.preloadAllAfterUnlock();
    storybookAudio.play('pageFlip');
    setIsOpeningRoom(true);

    const delay = reducedMotion ? 160 : 520;
    const t = window.setTimeout(() => {
      setIsOpeningRoom(false);
      setBookOpen(true);
    }, delay);
    timersRef.current.push(t);
  }, [lampOn, bookOpen, isOpeningRoom, reducedMotion]);

  const handleNavigate = useCallback(
    (nextIndex: number, dir: 'forward' | 'back') => {
      if (nextIndex < 0 || nextIndex >= TOTAL_PAGES || nextIndex === pageIndex) return;
      setDirection(dir);
      setPageIndex(nextIndex);
      setHasTurnedOnce(true);
      if (nextIndex === TOTAL_PAGES - 1) {
        setHasCompletedBook(true);
      }

      glitterRef.current?.spawnPageTurn(dir);
      storybookAudio.play('shimmer');
    },
    [pageIndex]
  );

  // Closing the book ONLY sets bookOpen = false — lampOn stays EXACTLY as it was!
  const handleCloseBook = useCallback(() => {
    clearScheduled();
    storybookAudio.play('bookClose');

    if (pageIndex === TOTAL_PAGES - 1) {
      setHasCompletedBook(true);
    }
    setIsOpeningRoom(false);
    setBookOpen(false);
  }, [pageIndex]);

  const roomMode: RoomSceneMode = bookOpen
    ? 'open'
    : isOpeningRoom
      ? 'opening'
      : lampOn
        ? 'lit'
        : 'dark';

  const showKnobOutline = !lampOn && !bookOpen && (!hasTurnedOffManually || hasCompletedBook);
  const showLampCue = showKnobOutline;

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <SoundToggle
          muted={muted}
          onToggle={handleToggleMute}
          onLightSurface={bookOpen}
        />

        <AnimatePresence>
          {(lampOn || bookOpen) && (
            <LampToggle
              key="lamp-toggle"
              lampOn={lampOn}
              onToggle={handleToggleLamp}
              onLightSurface={bookOpen}
            />
          )}
        </AnimatePresence>

        <main aria-label={portfolio.siteTitle}>
          <Room
            mode={roomMode}
            lampOn={lampOn}
            showKnobOutline={showKnobOutline}
            showLampCue={showLampCue}
            coverTitle={portfolio.room.coverTitle}
            lampCue={portfolio.room.lampCue}
            lampAriaLabel={portfolio.room.lampAriaLabel}
            openBookCue={portfolio.room.openBookCue}
            reducedMotion={reducedMotion}
            onToggleLamp={handleToggleLamp}
            onOpenBook={handleOpenBook}
          />

          <AnimatePresence>
            {bookOpen && (
              <Book
                key="storybook"
                data={portfolio}
                pageIndex={pageIndex}
                direction={direction}
                hasTurnedOnce={hasTurnedOnce}
                bookmarkPos={bookmarkPos}
                reducedMotion={reducedMotion}
                onBookmarkMove={setBookmarkPos}
                onNavigate={handleNavigate}
                onCloseBook={handleCloseBook}
                onGlitterBurst={(x, y, count) => glitterRef.current?.spawnBurstAt(x, y, count)}
              />
            )}
          </AnimatePresence>
        </main>

        <GlitterCanvas ref={glitterRef} reducedMotion={reducedMotion} />
      </div>
    </MotionConfig>
  );
}

export default App;
