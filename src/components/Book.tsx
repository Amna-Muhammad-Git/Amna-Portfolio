import { useEffect, useRef, useState, type TouchEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { PortfolioData } from '../types/portfolio';
import { ASSETS, FALLBACK_GRADIENT, preloadImage } from '../utils/assets';
import { Bookmark } from './Bookmark';
import { GardenEffects } from './GardenEffects';
import { ForestEffects } from './ForestEffects';
import { SceneEffects } from './SceneEffects';
import { Greeting } from './pages/Greeting';
import { Projects } from './pages/Projects';
import { Activities } from './pages/Activities';
import { Experience } from './pages/Experience';
import { Education } from './pages/Education';
import { Social } from './pages/Social';

interface BookProps {
  data: PortfolioData;
  pageIndex: number;
  direction: 'forward' | 'back';
  hasTurnedOnce: boolean;
  bookmarkPos: { x: number; y: number };
  reducedMotion: boolean;
  onBookmarkMove: (pos: { x: number; y: number }) => void;
  onNavigate: (nextIndex: number, dir: 'forward' | 'back') => void;
  onCloseBook: () => void;
  onGlitterBurst: (clientX: number, clientY: number, count?: number) => void;
}

const TOTAL_PAGES = 6;

const PAGE_BG_LIST: (string | null)[] = [
  ASSETS.greetingBg,
  ASSETS.projects1Bg,
  ASSETS.aboutBg, // Education page
  ASSETS.socialBg, // Activities page uses moonlit garden lawn (image-14)
  ASSETS.experienceBg,
  ASSETS.socialBg, // Social page uses moonlit garden lawn (image-14)
];

const PAGE_LABELS = [
  'Welcome',
  'Projects',
  'Education',
  'Activities',
  'Experience',
  'Let’s connect',
];

export function Book({
  data,
  pageIndex,
  direction,
  hasTurnedOnce: _hasTurnedOnce,
  bookmarkPos,
  reducedMotion,
  onBookmarkMove,
  onNavigate,
  onCloseBook,
  onGlitterBurst,
}: BookProps) {
  const bookRef = useRef<HTMLDivElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const [failedBgs, setFailedBgs] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const bg = PAGE_BG_LIST[pageIndex];
    if (!bg) return;
    void preloadImage(bg).then((ok) => {
      if (!ok) {
        setFailedBgs((prev) => ({ ...prev, [bg]: true }));
      }
    });
    const nextBg = PAGE_BG_LIST[pageIndex + 1];
    const prevBg = PAGE_BG_LIST[pageIndex - 1];
    if (nextBg) void preloadImage(nextBg);
    if (prevBg) void preloadImage(prevBg);
  }, [pageIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }
      if (target?.getAttribute('role') === 'tab') {
        return;
      }
      if (e.key === 'ArrowRight' && pageIndex < TOTAL_PAGES - 1) {
        e.preventDefault();
        onNavigate(pageIndex + 1, 'forward');
      } else if (e.key === 'ArrowLeft' && pageIndex > 0) {
        e.preventDefault();
        onNavigate(pageIndex - 1, 'back');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [pageIndex, onNavigate]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest('[data-no-swipe="true"]') || target?.closest('.bookmark-handle')) {
      touchStartRef.current = null;
      return;
    }
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0 && pageIndex < TOTAL_PAGES - 1) {
        onNavigate(pageIndex + 1, 'forward');
      } else if (dx > 0 && pageIndex > 0) {
        onNavigate(pageIndex - 1, 'back');
      }
    }
  };

  const bgSrc = PAGE_BG_LIST[pageIndex];
  const isPlainPage = bgSrc === null;
  const bgStyle =
    isPlainPage
      ? undefined
      : failedBgs[bgSrc]
        ? { backgroundImage: FALLBACK_GRADIENT }
        : { backgroundImage: `url(${bgSrc})` };

  const slideVariants = reducedMotion
    ? {
        enter: { opacity: 0 },
        center: { opacity: 1 },
        exit: { opacity: 0 },
      }
    : {
        enter: (dir: 'forward' | 'back') => ({
          x: dir === 'forward' ? '28%' : '-28%',
          opacity: 0,
          scale: 0.985,
        }),
        center: {
          x: '0%',
          opacity: 1,
          scale: 1,
        },
        exit: (dir: 'forward' | 'back') => ({
          x: dir === 'forward' ? '-24%' : '24%',
          opacity: 0,
          scale: 0.985,
        }),
      };

  const renderPage = (index: number) => {
    switch (index) {
      case 0:
        return (
          <Greeting
            data={data.greeting}
            cvUrl={data.cvUrl}
            downloadCvLabel={data.downloadCvLabel}
          />
        );
      case 1:
        return (
          <Projects
            heading={data.projectsHeading}
            items={data.projects}
            footer={data.projectsFooter}
          />
        );
      case 2:
        return <Education data={data.education} reducedMotion={reducedMotion} />;
      case 3:
        return (
          <Activities
            meta={data.activities}
            riddles={data.riddles}
            reducedMotion={reducedMotion}
            onGlitterBurst={onGlitterBurst}
          />
        );
      case 4:
        return <Experience data={data.experience} />;
      case 5:
        return <Social data={data.social} onCloseBook={onCloseBook} />;
      default:
        return (
          <Greeting
            data={data.greeting}
            cvUrl={data.cvUrl}
            downloadCvLabel={data.downloadCvLabel}
          />
        );
    }
  };

  return (
    <motion.div
      ref={bookRef}
      className="book-shell"
      role="region"
      aria-label={`Storybook portfolio — page ${pageIndex + 1} of ${TOTAL_PAGES}: ${PAGE_LABELS[pageIndex]}`}
      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 48, scale: 0.9 }}
      animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 36, scale: 0.88 }}
      transition={{
        duration: reducedMotion ? 0.3 : 1,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div
        className="book-page-viewport"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={pageIndex}
            className="book-page-slide"
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              duration: reducedMotion ? 0.3 : 0.7,
              ease: [0.25, 0.85, 0.3, 1],
            }}
          >
            <div
              className={`book-page-bg ${isPlainPage ? 'book-page-bg--plain' : ''}`}
              style={bgStyle}
              aria-hidden="true"
            />
            {pageIndex === 0 && <GardenEffects />}
            {pageIndex === 1 && <SceneEffects variant="village" />}
            {pageIndex === 2 && <ForestEffects />}
            {(pageIndex === 3 || pageIndex === 5) && <SceneEffects variant="moonlit" />}
            {pageIndex === 4 && <SceneEffects variant="desk" />}
            {!isPlainPage && <div className="book-page-inner-frame" aria-hidden="true" />}
            <div className={`book-page-content ${pageIndex === 2 ? 'book-page-content--education' : ''}`}>
              {renderPage(pageIndex)}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Draggable floating pink ribbon bookmark (persists across pages) */}
      <Bookmark
        constraintsRef={bookRef}
        position={bookmarkPos}
        onPositionChange={onBookmarkMove}
        tooltipText={data.navigation.bookmarkTooltip}
      />

      {/* Bottom page navigation bar */}
      <nav className="book-nav" aria-label="Storybook page navigation">
        <div className="book-nav-pill">
          {pageIndex === 0 ? (
            <button
              type="button"
              className="book-nav-btn book-nav-btn--close"
              onClick={onCloseBook}
              aria-label="Close the book"
            >
              {data.social.closeBookLabel}
            </button>
          ) : (
            <button
              type="button"
              className="book-nav-btn"
              onClick={() => onNavigate(pageIndex - 1, 'back')}
              aria-label="Go to previous page"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              <span>Back</span>
            </button>
          )}

          <span className="book-nav-counter" aria-live="polite">
            {pageIndex + 1} / {TOTAL_PAGES}
          </span>

          <button
            type="button"
            className="book-nav-btn"
            onClick={() => onNavigate(pageIndex + 1, 'forward')}
            disabled={pageIndex === TOTAL_PAGES - 1}
            aria-label="Go to next page"
          >
            <span>Next</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>
      </nav>
    </motion.div>
  );
}
