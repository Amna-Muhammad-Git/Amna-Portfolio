import { ASSETS } from '../utils/assets';

interface StarSpec {
  left: string;
  top: string;
  size: number;
  delay: string;
  duration: string;
  kind: 'four' | 'dot';
}

// Positioned directly over the painted stars & moonlit sky inside the 4 window panes
const WINDOW_STARS: StarSpec[] = [
  { left: '12.6%', top: '16.0%', size: 13, delay: '0.2s', duration: '3.1s', kind: 'four' },
  { left: '13.5%', top: '35.5%', size: 17, delay: '1.1s', duration: '2.7s', kind: 'four' },
  { left: '25.4%', top: '36.2%', size: 16, delay: '0.6s', duration: '3.4s', kind: 'four' },
  { left: '10.6%', top: '50.2%', size: 16, delay: '1.8s', duration: '2.9s', kind: 'four' },
  { left: '20.6%', top: '52.4%', size: 12, delay: '0.9s', duration: '3.6s', kind: 'four' },
  { left: '22.6%', top: '64.5%', size: 14, delay: '2.1s', duration: '3.2s', kind: 'four' },
  // Delicate twinkling dot stars scattered across the glass panes
  { left: '19.0%', top: '16.8%', size: 4, delay: '0.4s', duration: '2.5s', kind: 'dot' },
  { left: '25.6%', top: '17.5%', size: 5, delay: '1.6s', duration: '3.0s', kind: 'dot' },
  { left: '26.2%', top: '22.0%', size: 4, delay: '0.8s', duration: '2.8s', kind: 'dot' },
  { left: '15.0%', top: '24.4%', size: 4, delay: '1.9s', duration: '3.3s', kind: 'dot' },
  { left: '23.3%', top: '34.4%', size: 4, delay: '0.3s', duration: '2.6s', kind: 'dot' },
  { left: '21.1%', top: '37.8%', size: 5, delay: '1.3s', duration: '3.1s', kind: 'dot' },
  { left: '18.6%', top: '47.2%', size: 4, delay: '2.3s', duration: '2.9s', kind: 'dot' },
  { left: '24.6%', top: '53.3%', size: 4, delay: '0.7s', duration: '3.5s', kind: 'dot' },
  { left: '13.1%', top: '56.2%', size: 4, delay: '1.5s', duration: '2.7s', kind: 'dot' },
  { left: '26.4%', top: '60.4%', size: 4, delay: '2.0s', duration: '3.2s', kind: 'dot' },
];

interface WindowEffectsProps {
  lampOn: boolean;
  showOpenRoom: boolean;
}

export function WindowEffects({ lampOn, showOpenRoom }: WindowEffectsProps) {
  return (
    <div
      className={`window-fx-layer ${showOpenRoom ? 'window-fx-layer--open-room' : ''}`}
    >
      {/* Soft shimmering crescent moon halo */}
      <div className={`window-moon-glow ${lampOn ? 'window-moon-glow--lit' : ''}`} />

      {/* Sparkling 4-point & dot stars inside the window panes */}
      <div className={`window-stars ${lampOn ? 'window-stars--lit' : ''}`}>
        {WINDOW_STARS.map((star, idx) => (
          <span
            key={idx}
            className={`twinkle-star ${star.kind === 'four' ? 'twinkle-star--four' : 'twinkle-star--dot'}`}
            style={{
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: star.delay,
              animationDuration: star.duration,
            }}
          >
            {star.kind === 'four' && (
              <svg viewBox="0 0 24 24" fill="currentColor" width="100%" height="100%">
                <path d="M12 0 L14.4 9.6 L24 12 L14.4 14.4 L12 24 L9.6 14.4 L0 12 L9.6 9.6 Z" />
              </svg>
            )}
          </span>
        ))}
      </div>

      {/* Delicate night wind wisps gliding across the window sky */}
      <svg
        className={`window-wind-svg ${lampOn ? 'window-wind-svg--lit' : ''}`}
        viewBox="0 0 1000 562.5"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          className="wind-streak wind-streak--1"
          d="M 75 155 Q 145 140, 215 158 T 305 148"
          stroke="rgba(255, 248, 255, 0.34)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          className="wind-streak wind-streak--2"
          d="M 60 285 Q 130 270, 200 292 T 290 278"
          stroke="rgba(255, 242, 252, 0.28)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          className="wind-streak wind-streak--3"
          d="M 85 372 Q 160 356, 225 375 T 318 362"
          stroke="rgba(255, 248, 255, 0.26)"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>

      {/* Gently swaying sheer watercolor curtain cropped directly from image-06 */}
      <img
        src={ASSETS.curtainLayer}
        alt=""
        className={`window-curtain-sway ${lampOn ? 'window-curtain-sway--lit' : ''}`}
        draggable={false}
      />
    </div>
  );
}
