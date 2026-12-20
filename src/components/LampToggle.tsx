import { motion } from 'framer-motion';

interface LampToggleProps {
  lampOn: boolean;
  onToggle: () => void;
  onLightSurface?: boolean;
}

export function LampToggle({
  lampOn,
  onToggle,
  onLightSurface = false,
}: LampToggleProps) {
  return (
    <motion.button
      type="button"
      className={`lamp-toggle ${onLightSurface ? 'on-light' : ''} ${lampOn ? 'is-on' : ''}`}
      onClick={onToggle}
      aria-label={lampOn ? 'Switch off the lamp' : 'Switch on the lamp'}
      aria-pressed={lampOn}
      title={lampOn ? 'Switch off the lamp' : 'Switch on the lamp'}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.85 }}
      transition={{ duration: 0.25 }}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M9 18h6" />
        <path d="M10 22h4" />
        <path d="M12 2a7 7 0 0 0-4 12.74V16a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-1.26A7 7 0 0 0 12 2z" />
      </svg>
    </motion.button>
  );
}
