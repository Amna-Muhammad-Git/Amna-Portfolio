interface SoundToggleProps {
  muted: boolean;
  onToggle: () => void;
  onLightSurface?: boolean;
}

export function SoundToggle({ muted, onToggle, onLightSurface = false }: SoundToggleProps) {
  return (
    <button
      type="button"
      className={`sound-toggle ${onLightSurface ? 'on-light' : ''}`}
      onClick={onToggle}
      aria-label={muted ? 'Unmute storybook sound effects' : 'Mute storybook sound effects'}
      aria-pressed={!muted}
      title={muted ? 'Sound off (click to unmute)' : 'Sound on (click to mute)'}
    >
      {muted ? (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M11 5L6 9H2v6h4l5 4V5z" />
          <line x1="22" y1="9" x2="16" y2="15" />
          <line x1="16" y1="9" x2="22" y2="15" />
        </svg>
      ) : (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M11 5L6 9H2v6h4l5 4V5z" />
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </svg>
      )}
    </button>
  );
}
