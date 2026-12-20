import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ASSETS, FALLBACK_GRADIENT, preloadImage } from '../utils/assets';
import { CursorHint } from './CursorHint';
import { WindowEffects } from './WindowEffects';

export type RoomSceneMode = 'dark' | 'lit' | 'opening' | 'open';

interface RoomProps {
  mode: RoomSceneMode;
  lampOn: boolean;
  showKnobOutline: boolean;
  showLampCue: boolean;
  coverTitle: string;
  lampCue: string;
  lampAriaLabel: string;
  openBookCue: string;
  reducedMotion: boolean;
  onToggleLamp: () => void;
  onOpenBook: () => void;
}

export function Room({
  mode,
  lampOn,
  showKnobOutline,
  showLampCue,
  coverTitle,
  lampCue,
  lampAriaLabel,
  openBookCue,
  reducedMotion,
  onToggleLamp,
  onOpenBook,
}: RoomProps) {
  const [darkRoomOk, setDarkRoomOk] = useState(true);
  const [litRoomOk, setLitRoomOk] = useState(true);

  useEffect(() => {
    void preloadImage(ASSETS.roomDark).then(setDarkRoomOk);
    void preloadImage(ASSETS.roomLitOpen).then(setLitRoomOk);
  }, []);

  const showOpenRoom = mode === 'opening' || mode === 'open';
  const showOpenButton = mode === 'lit';
  const transitionDuration = reducedMotion ? 0.3 : 1;

  return (
    <section
      className="room-viewport"
      aria-label={lampOn ? 'Illuminated cozy room with storybook' : 'Dark cozy room with bedside lamp'}
    >
      <div className="room-stage">
        {/* Base room image (image-06): deep dark night when off, rich warm colors when on */}
        <div
          className={`room-bg-layer room-bg-layer--dark ${lampOn ? 'room-bg-layer--is-lit' : 'room-bg-layer--is-dark'
            }`}
          style={{
            backgroundImage: darkRoomOk ? `url(${ASSETS.roomDark})` : FALLBACK_GRADIENT,
            opacity: showOpenRoom ? 0 : 1,
          }}
          aria-hidden="true"
        />

        {/* Open glowing book room image (image-05) cross-fades in as book opens */}
        <div
          className="room-bg-layer room-bg-layer--open"
          style={{
            backgroundImage: litRoomOk ? `url(${ASSETS.roomLitOpen})` : FALLBACK_GRADIENT,
            opacity: showOpenRoom ? 1 : 0,
            transitionDuration: `${transitionDuration}s`,
          }}
          aria-hidden="true"
        />

        {/* Sparkling stars, moon glow, moving night wind, and softly swaying curtain */}
        <WindowEffects lampOn={lampOn} showOpenRoom={showOpenRoom} />

        {/* Soft atmospheric dark shade overlay: keeps room deep dark while lamp shade stays faintly visible */}
        <div
          className={`room-dark-shade ${lampOn || showOpenRoom ? 'room-dark-shade--off' : ''}`}
          aria-hidden="true"
        />

        {/* Rich warm ambient glow radiating naturally from the lamp once switched on */}
        <motion.div
          className="room-lamp-halo"
          initial={false}
          animate={{
            opacity: lampOn && !showOpenRoom ? [0.72, 0.92, 0.76, 0.98, 0.72] : 0,
            scale: lampOn && !showOpenRoom ? [0.96, 1.04, 0.98, 1.03, 0.96] : 0.85,
          }}
          transition={
            lampOn && !reducedMotion
              ? {
                opacity: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
                scale: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
              }
              : { duration: 0.3 }
          }
          aria-hidden="true"
        />

        {/* "Portfolio" embossed directly onto the closed pink book cover in exact perspective */}
        <AnimatePresence>
          {!showOpenRoom && (
            <motion.div
              className={`book-cover-label ${lampOn ? 'book-cover-label--lit' : 'book-cover-label--dark'
                }`}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0.3 : 0.45 }}
            >
              <span className="book-cover-title">{coverTitle}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Full lamp area clickable — toggles lamp ON and OFF anytime (no distracting native tooltip) */}
        <button
          type="button"
          className="lamp-hotspot"
          onClick={onToggleLamp}
          disabled={showOpenRoom}
          aria-label={lampOn ? 'Switch off the bedside lamp' : lampAriaLabel}
        />

        {/* Animated delicate pull-chain rope & clean circle outline hugging the knob */}
        <AnimatePresence>
          {!showOpenRoom && (
            <div className="lamp-rope-anchor">
              {/* Delicate vertical beaded rope tucked cleanly beneath the shade brim */}
              <motion.div
                className={`lamp-rope-line ${lampOn ? 'lamp-rope-line--lit' : ''}`}
                initial={false}
                animate={{ height: lampOn ? 'calc(100% + 20px)' : '100%' }}
                transition={
                  reducedMotion
                    ? { duration: 0.2 }
                    : { type: 'spring', stiffness: 320, damping: 16, mass: 0.8 }
                }
                aria-hidden="true"
              />

              {/* Knob button moves down with the rope; light outline in dark room darkens when lamp is ON */}
              <motion.button
                type="button"
                className={`lamp-knob-btn ${showKnobOutline ? 'lamp-knob-btn--outline' : ''} ${lampOn ? 'lamp-knob-btn--lit' : ''
                  }`}
                onClick={onToggleLamp}
                aria-label={lampOn ? 'Pull chain to switch off the lamp' : 'Pull chain to switch on the lamp'}
                aria-pressed={lampOn}
                initial={false}
                animate={{ y: lampOn ? 20 : 0 }}
                transition={
                  reducedMotion
                    ? { duration: 0.2 }
                    : { type: 'spring', stiffness: 320, damping: 16, mass: 0.8 }
                }
              >
                <span className="lamp-knob-bead" aria-hidden="true" />
              </motion.button>
            </div>
          )}
        </AnimatePresence>

        {/* Hand-drawn floating instruction cue with curved arrow pointing straight to the knob */}
        <AnimatePresence>
          {mode === 'dark' && showLampCue && <CursorHint text={lampCue} />}
        </AnimatePresence>
      </div>

      {/* Hand-drawn "OPEN THE BOOK" cue + curved arrow pointing at the book, plus clickable book hotspot */}
      <AnimatePresence>
        {showOpenButton && (
          <motion.div
            className="open-book-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.25 : 0.6, delay: reducedMotion ? 0 : 0.3 }}
          >
            <button
              type="button"
              className="open-book-text-btn"
              onClick={onOpenBook}
              aria-label={openBookCue}
            >
              <span>OPEN THE</span>
              <span>BOOK</span>
            </button>

            <svg
              className="open-book-arrow-svg"
              viewBox="0 0 1000 562.5"
              preserveAspectRatio="none"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <g className="hand-cue-arrow-group">
                <path
                  d="M 655 322 C 705 320, 742 352, 755 414"
                  stroke="rgba(255, 250, 240, 0.94)"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <path
                  d="M 742 403 L 756 418 L 765 398"
                  stroke="rgba(255, 250, 240, 0.94)"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            </svg>

            {/* Clickable hotspot directly over the closed pink book */}
            <button
              type="button"
              className="book-hotspot"
              onClick={onOpenBook}
              aria-label={openBookCue}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
