import { motion } from 'framer-motion';

interface CursorHintProps {
  text: string;
}

/**
 * Hand-drawn floating instruction cue with a curved SVG arrow locked to
 * exact 16:9 room-stage coordinates so the tip ALWAYS points directly
 * at the lamp pull-chain switch button (93.8%, 71.8%) on every screen size.
 */
export function CursorHint({ text }: CursorHintProps) {
  const words = text.split(' ');
  const line1 = words.length > 2 ? words.slice(0, 2).join(' ') : words[0];
  const line2 = words.length > 2 ? words.slice(2).join(' ') : words.slice(1).join(' ');

  return (
    <motion.div
      className="hand-cue-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      aria-hidden="true"
    >
      {/* Floating hand-lettered white text (no pill/box background) */}
      <div className="hand-cue-text">
        <span>{line1}</span>
        {line2 && <span>{line2}</span>}
      </div>

      {/* Exact 16:9 SVG arrow curving over the lamp shade straight to the pull-chain button */}
      <svg
        className="hand-cue-arrow-svg"
        viewBox="0 0 1000 562.5"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g className="hand-cue-arrow-group">
          <path
            d="M 818 265 C 915 245, 982 288, 974 360 C 971 380, 963 392, 954 398"
            stroke="rgba(255, 250, 240, 0.94)"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M 956 382 L 951 400 L 969 396"
            stroke="rgba(255, 250, 240, 0.94)"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </motion.div>
  );
}
