import { useEffect, useState, type RefObject } from 'react';
import { AnimatePresence, motion, useMotionValue } from 'framer-motion';

interface BookmarkProps {
  constraintsRef: RefObject<HTMLDivElement>;
  position: { x: number; y: number };
  onPositionChange: (pos: { x: number; y: number }) => void;
  tooltipText: string;
}

export function Bookmark({
  constraintsRef,
  position,
  onPositionChange,
  tooltipText,
}: BookmarkProps) {
  const [hovered, setHovered] = useState(false);
  const [hasSeenTooltip, setHasSeenTooltip] = useState(false);
  const [dragging, setDragging] = useState(false);

  const x = useMotionValue(position.x);
  const y = useMotionValue(position.y);

  useEffect(() => {
    x.set(position.x);
    y.set(position.y);
  }, [position.x, position.y, x, y]);

  const handleMouseEnter = () => {
    if (!hasSeenTooltip) {
      setHovered(true);
    }
  };

  const handleMouseLeave = () => {
    if (hovered) {
      setHovered(false);
      setHasSeenTooltip(true);
    }
  };

  const handleDragStart = () => {
    setDragging(true);
    setHovered(false);
    setHasSeenTooltip(true);
  };

  const handleDragEnd = () => {
    setDragging(false);
    onPositionChange({
      x: x.get(),
      y: y.get(),
    });
  };

  return (
    <div className="bookmark-layer">
      <motion.div
        className="bookmark-handle"
        role="button"
        tabIndex={0}
        aria-label="Draggable ribbon bookmark"
        title={tooltipText}
        drag
        dragConstraints={constraintsRef}
        dragElastic={0.08}
        dragMomentum={false}
        style={{ x, y }}
        animate={{ scale: dragging ? 1.04 : 1 }}
        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={handleMouseEnter}
        onBlur={handleMouseLeave}
        whileHover={{ scale: 1.05 }}
      >
        <AnimatePresence>
          {hovered && !hasSeenTooltip && !dragging && (
            <motion.span
              className="bookmark-tooltip"
              initial={{ opacity: 0, x: 6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 4 }}
              transition={{ duration: 0.2 }}
            >
              {tooltipText}
            </motion.span>
          )}
        </AnimatePresence>

        {/* Pink ribbon SVG (44 × 120 px) */}
        <svg
          width="44"
          height="120"
          viewBox="0 0 44 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="ribbonGrad" x1="0" y1="0" x2="44" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f9c2da" />
              <stop offset="52%" stopColor="#f099c0" />
              <stop offset="100%" stopColor="#d972a2" />
            </linearGradient>
            <linearGradient id="ribbonSheen" x1="0" y1="0" x2="0" y2="112" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#fff4f9" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#ffd98a" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          {/* Main ribbon tail */}
          <path
            d="M4 0 H40 V114 L22 96 L4 114 Z"
            fill="url(#ribbonGrad)"
            stroke="#fff4f9"
            strokeWidth="1.2"
          />
          {/* Stitched inner sheen */}
          <path
            d="M9 0 H35 V103 L22 90 L9 103 Z"
            fill="none"
            stroke="url(#ribbonSheen)"
            strokeWidth="1.3"
            strokeDasharray="4 4"
          />
          {/* Gold heart/sparkle emblem */}
          <path
            d="M22 66 L24.2 72.2 L30.4 74.4 L24.2 76.6 L22 82.8 L19.8 76.6 L13.6 74.4 L19.8 72.2 Z"
            fill="#ffe5a3"
            opacity="0.92"
          />
        </svg>
      </motion.div>
    </div>
  );
}
