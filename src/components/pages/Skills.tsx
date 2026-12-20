import { useEffect, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { PortfolioData, SkillEnvelope } from '../../types/portfolio';
import { storybookAudio } from '../../utils/audio';

interface SkillsProps {
  meta: PortfolioData['skillsPage'];
  items: PortfolioData['skills'];
  reducedMotion: boolean;
  onGlitterBurst: (clientX: number, clientY: number, count?: number) => void;
  onSkipNext: () => void;
}

const MUSHROOM_POSITIONS: { left: string; top: string }[] = [
  { left: '20%', top: '66%' },
  { left: '33%', top: '74%' },
  { left: '52%', top: '64%' },
  { left: '60%', top: '78%' },
  { left: '74%', top: '66%' },
  { left: '84%', top: '76%' },
];

const SPORES = [
  { dx: -18, dy: -54, color: '#fff1a8', delay: '0s' },
  { dx: -6, dy: -66, color: '#f7b6d2', delay: '0.12s' },
  { dx: 8, dy: -62, color: '#fff1a8', delay: '0.06s' },
  { dx: 18, dy: -48, color: '#f7b6d2', delay: '0.18s' },
  { dx: -12, dy: -44, color: '#f7b6d2', delay: '0.24s' },
  { dx: 4, dy: -74, color: '#fff1a8', delay: '0.2s' },
  { dx: 14, dy: -58, color: '#fff1a8', delay: '0.28s' },
];

export function Skills({
  meta,
  items,
  reducedMotion,
  onGlitterBurst,
  onSkipNext,
}: SkillsProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [openedIds, setOpenedIds] = useState<Record<string, boolean>>({});
  const [burstKey, setBurstKey] = useState<{ id: string; seq: number } | null>(null);
  const [announcement, setAnnouncement] = useState('');
  const [celebratedAll, setCelebratedAll] = useState(false);

  const openedCount = Object.values(openedIds).filter(Boolean).length;
  const allOpened = openedCount >= items.length;
  const activeSkill: SkillEnvelope | null =
    activeId ? items.find((item) => item.id === activeId) ?? null : null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeId) {
        setActiveId(null);
        setAnnouncement('Closed');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeId]);

  const handleClosePanel = () => {
    setActiveId(null);
    setAnnouncement('Closed');
  };

  const handleTapMushroom = (skill: SkillEnvelope, e: MouseEvent<HTMLButtonElement>) => {
    storybookAudio.unlock();
    storybookAudio.preloadAllAfterUnlock();

    if (activeId === skill.id) {
      handleClosePanel();
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    setBurstKey((prev) => ({ id: skill.id, seq: (prev?.seq ?? 0) + 1 }));
    storybookAudio.play('shimmer');
    storybookAudio.play('pageFlip', 120);

    if (!reducedMotion) {
      onGlitterBurst(rect.left + rect.width / 2, rect.top + rect.height * 0.35, 24);
    }

    setActiveId(skill.id);
    setAnnouncement(`Opened ${skill.heading}`);

    setOpenedIds((prev) => {
      if (prev[skill.id]) return prev;
      const next = { ...prev, [skill.id]: true };
      const count = Object.values(next).filter(Boolean).length;
      if (count >= items.length && !celebratedAll) {
        setCelebratedAll(true);
        storybookAudio.play('chime', 240);
      }
      return next;
    });
  };

  return (
    <div className="mushrooms-page">
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      {/* Flowing water highlight strip across the forest stream */}
      <div className="stream-flow-strip" aria-hidden="true" />

      {/* Compact top header (<= 18% viewport height) */}
      <header className="stones-header">
        <div className="stones-title-pill">
          <h2 className="stones-heading">{meta.heading}</h2>
          <p className="stones-subtitle">{meta.subtitle}</p>
        </div>

        <div className="stones-meta-row">
          <span className="stones-counter" aria-live="polite">
            Opened {openedCount} of {items.length}.
          </span>
          <button
            type="button"
            className="stones-skip-link"
            onClick={onSkipNext}
          >
            {meta.skipLabel}
          </button>
        </div>

        {allOpened && (
          <p className="stones-complete-msg">{meta.completionMessage}</p>
        )}
      </header>

      {/* Fixed upper-middle skill panel (never scrolls, fits cleanly on screen) */}
      <div className="stones-panel-anchor">
        <AnimatePresence mode="wait">
          {activeSkill && (
            <motion.div
              key={activeSkill.id}
              className="stone-skill-panel"
              role="region"
              aria-label={activeSkill.heading}
              initial={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 38, scale: 0.94 }
              }
              animate={
                reducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0, scale: 1 }
              }
              exit={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 12, scale: 0.96 }
              }
              transition={{
                duration: reducedMotion ? 0.3 : 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="stone-panel-header">
                <h3 className="stone-panel-title">{activeSkill.heading}</h3>
                <button
                  type="button"
                  className="stone-panel-close"
                  onClick={handleClosePanel}
                >
                  {meta.closeLabel}
                </button>
              </div>

              <div className="stone-panel-pills-wrap">
                <div className="stone-panel-pills">
                  {activeSkill.items.map((skillName, idx) => (
                    <motion.span
                      key={skillName}
                      className="stone-skill-pill"
                      initial={
                        reducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: 8, scale: 0.9 }
                      }
                      animate={
                        reducedMotion
                          ? { opacity: 1 }
                          : { opacity: 1, y: 0, scale: 1 }
                      }
                      transition={
                        reducedMotion
                          ? { duration: 0.3 }
                          : {
                              duration: 0.28,
                              delay: 0.14 + idx * 0.08,
                              ease: [0.22, 1, 0.36, 1],
                            }
                      }
                    >
                      {skillName}
                    </motion.span>
                  ))}
                </div>
                {!reducedMotion && <span className="env-light-wave" aria-hidden="true" />}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Six animated SVG mushrooms placed on the forest floor */}
      {items.map((skill, idx) => {
        const pos = MUSHROOM_POSITIONS[idx] ?? { left: '50%', top: '70%' };
        const isOpened = Boolean(openedIds[skill.id]);
        const isActive = activeId === skill.id;
        const showBurst = burstKey?.id === skill.id;

        return (
          <div
            key={skill.id}
            className="mushroom-anchor"
            style={{ left: pos.left, top: pos.top }}
          >
            {/* Hand-drawn "Tap me" arrow cue (only on unopened mushrooms) */}
            <AnimatePresence>
              {!isOpened && (
                <motion.div
                  className="mushroom-cue"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  aria-hidden="true"
                >
                  <span className="mushroom-cue-text">Tap me</span>
                  <svg
                    className="mushroom-cue-arrow"
                    viewBox="0 0 28 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M14 2 C15 8, 14 14, 14 19"
                      stroke="rgba(255, 250, 240, 0.96)"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    <path
                      d="M8 14 L14 21 L20 14"
                      stroke="rgba(255, 250, 240, 0.96)"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Expanding ripple & floating spores on tap */}
            {showBurst && !reducedMotion && (
              <>
                <span key={`r-${burstKey?.seq}`} className="mushroom-ripple" aria-hidden="true" />
                {SPORES.map((sp, sIdx) => (
                  <span
                    key={`sp-${burstKey?.seq}-${sIdx}`}
                    className="mushroom-spore"
                    style={{
                      backgroundColor: sp.color,
                      animationDelay: sp.delay,
                      ['--spore-dx' as string]: `${sp.dx}px`,
                      ['--spore-dy' as string]: `${sp.dy}px`,
                    }}
                    aria-hidden="true"
                  />
                ))}
              </>
            )}

            <button
              type="button"
              className={`mushroom-btn ${isOpened ? 'is-opened' : 'is-bud'} ${
                isActive ? 'is-active' : ''
              }`}
              style={{ animationDelay: `${idx * 0.35}s` }}
              onClick={(e) => handleTapMushroom(skill, e)}
              aria-label={`${skill.heading} mushroom, ${isOpened ? 'opened' : 'not opened'}`}
              aria-expanded={isActive}
            >
              {/* Soft gold glow ring at base when unopened */}
              {!isOpened && <span className="mushroom-base-glow" aria-hidden="true" />}

              <svg
                className="mushroom-svg"
                viewBox="0 0 80 78"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                {/* Ground shadow */}
                <ellipse cx="40" cy="70" rx="22" ry="5.5" fill="rgba(42, 26, 36, 0.28)" />

                {/* Cream stem */}
                <path
                  d="M31 44 C31 54, 27 64, 30 69 C35 72, 45 72, 50 69 C53 64, 49 54, 49 44 Z"
                  fill="#fff6ef"
                  stroke="#e3c9b4"
                  strokeWidth="1.4"
                />
                {/* Soft stem shading */}
                <path
                  d="M42 46 C42 56, 44 65, 43 70 C46 70, 48 69, 50 69 C52 64, 49 54, 49 44 Z"
                  fill="rgba(217, 178, 162, 0.32)"
                />

                {/* Cap group: closed bud scales open with overshoot on tap */}
                <g className="mushroom-cap-group">
                  {/* Underside gills */}
                  <ellipse cx="40" cy="43" rx="26" ry="7" fill="#fce4ee" stroke="#e5b4ca" strokeWidth="1.2" />
                  {/* Main rose cap with lighter pink rim */}
                  <path
                    d="M11 43 C11 21, 24 10, 40 10 C56 10, 69 21, 69 43 C61 48, 19 48, 11 43 Z"
                    fill="#f7b6d2"
                    stroke="#ffdce9"
                    strokeWidth="2.2"
                  />
                  {/* Cream spots */}
                  <circle className="mushroom-spot" cx="27" cy="28" r="5" fill="#fff6ef" />
                  <circle className="mushroom-spot" cx="44" cy="20" r="5.5" fill="#fff6ef" />
                  <circle className="mushroom-spot" cx="56" cy="32" r="4.4" fill="#fff6ef" />
                  <circle className="mushroom-spot" cx="38" cy="35" r="3.4" fill="#fff6ef" />
                  <circle className="mushroom-spot" cx="20" cy="37" r="2.6" fill="#fff6ef" />
                </g>
              </svg>
            </button>
          </div>
        );
      })}
    </div>
  );
}
