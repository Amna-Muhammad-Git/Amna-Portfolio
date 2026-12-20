interface SceneEffectsProps {
  variant: 'village' | 'moonlit' | 'desk';
}

const VILLAGE_LEAVES = [
  { left: '6%', top: '-4%', size: 12, delay: '0s', duration: '12s', color: '#f7b6d2' },
  { left: '22%', top: '-6%', size: 11, delay: '-3.4s', duration: '14s', color: '#ffc9a8' },
  { left: '48%', top: '-5%', size: 10, delay: '-6.2s', duration: '13s', color: '#fff1a8' },
  { left: '74%', top: '-4%', size: 12, delay: '-2.1s', duration: '15s', color: '#d9c2f0' },
  { left: '92%', top: '-6%', size: 11, delay: '-8.3s', duration: '12.8s', color: '#f7b6d2' },
];

const MOONLIT_STARS = [
  { left: '16%', top: '12%', size: 10, delay: '0.2s', duration: '2.8s' },
  { left: '29%', top: '8%', size: 8, delay: '1.1s', duration: '3.4s' },
  { left: '54%', top: '14%', size: 11, delay: '0.6s', duration: '2.6s' },
  { left: '66%', top: '9%', size: 9, delay: '1.8s', duration: '3.2s' },
  { left: '84%', top: '18%', size: 10, delay: '0.9s', duration: '2.9s' },
  { left: '11%', top: '24%', size: 8, delay: '2.2s', duration: '3.5s' },
];

const MOONLIT_LANTERNS = [
  { left: '20%', top: '76%', size: 62, delay: '0s' },
  { left: '34%', top: '52%', size: 46, delay: '-1.2s' },
  { left: '66%', top: '50%', size: 44, delay: '-2.1s' },
  { left: '88%', top: '42%', size: 58, delay: '-0.7s' },
];

const FIREFLIES_DOTS = [
  { left: '8%', top: '62%', delay: '0s', duration: '8.5s' },
  { left: '14%', top: '44%', delay: '-2.4s', duration: '9.8s' },
  { left: '86%', top: '56%', delay: '-4.2s', duration: '9.0s' },
  { left: '92%', top: '72%', delay: '-1.5s', duration: '10.4s' },
];

export function SceneEffects({ variant }: SceneEffectsProps) {
  return (
    <div className={`scene-fx-layer scene-fx-layer--${variant}`} aria-hidden="true">
      {variant === 'village' && (
        <>
          {/* Soft drifting cloud wisps across the upper village sky */}
          <span className="scene-cloud-band scene-cloud-band--1" />
          <span className="scene-cloud-band scene-cloud-band--2" />
          {VILLAGE_LEAVES.map((leaf, i) => (
            <span
              key={`vl-${i}`}
              className="scene-falling-leaf"
              style={{
                left: leaf.left,
                top: leaf.top,
                width: `${leaf.size}px`,
                height: `${leaf.size * 0.72}px`,
                backgroundColor: leaf.color,
                animationDelay: leaf.delay,
                animationDuration: leaf.duration,
              }}
            />
          ))}
          <span className="scene-lantern-pulse" style={{ left: '43%', top: '68%', width: '48px', height: '48px' }} />
          <span className="scene-lantern-pulse" style={{ left: '75%', top: '86%', width: '58px', height: '58px', animationDelay: '-1.3s' }} />
          {FIREFLIES_DOTS.map((f, i) => (
            <span
              key={`vf-${i}`}
              className="scene-firefly"
              style={{ left: f.left, top: f.top, animationDelay: f.delay, animationDuration: f.duration }}
            />
          ))}
        </>
      )}

      {variant === 'moonlit' && (
        <>
          {/* Soft drifting cloud wisps across the moonlit sky */}
          <span className="scene-cloud-band scene-cloud-band--1" />
          <span className="scene-cloud-band scene-cloud-band--3" />
          {MOONLIT_STARS.map((s, i) => (
            <span
              key={`ms-${i}`}
              className="scene-star"
              style={{
                left: s.left,
                top: s.top,
                width: `${s.size}px`,
                height: `${s.size}px`,
                animationDelay: s.delay,
                animationDuration: s.duration,
              }}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="100%" height="100%">
                <path d="M12 0 L14.4 9.6 L24 12 L14.4 14.4 L12 24 L9.6 14.4 L0 12 L9.6 9.6 Z" />
              </svg>
            </span>
          ))}
          {MOONLIT_LANTERNS.map((l, i) => (
            <span
              key={`ml-${i}`}
              className="scene-lantern-pulse"
              style={{
                left: l.left,
                top: l.top,
                width: `${l.size}px`,
                height: `${l.size}px`,
                animationDelay: l.delay,
              }}
            />
          ))}
          {FIREFLIES_DOTS.map((f, i) => (
            <span
              key={`mf-${i}`}
              className="scene-firefly"
              style={{ left: f.left, top: f.top, animationDelay: f.delay, animationDuration: f.duration }}
            />
          ))}
        </>
      )}

      {variant === 'desk' && (
        <>
          {/* Soft sunbeam / breeze shimmer drifting near the desk window */}
          <span className="scene-desk-beam" />
          <span className="scene-flower-glow" style={{ left: '59%', top: '42%', width: '110px', height: '110px' }} />
        </>
      )}
    </div>
  );
}
