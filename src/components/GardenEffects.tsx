interface LanternSpec {
  left: string;
  top: string;
  size: number;
  delay: string;
  duration: string;
}

interface FireflySpec {
  left: string;
  top: string;
  size: number;
  delay: string;
  duration: string;
  path: 'a' | 'b' | 'c';
}

interface SparkleSpec {
  left: string;
  top: string;
  size: number;
  delay: string;
  duration: string;
  kind: 'four' | 'dot';
}

interface BloomSpec {
  left: string;
  top: string;
  size: number;
  delay: string;
  duration: string;
  color: string;
}

interface PetalSpec {
  left: string;
  top: string;
  size: number;
  delay: string;
  duration: string;
}

// Hanging lanterns in image-03.jpeg that sway softly in the wind & glow warmly
const HANGING_LANTERNS: LanternSpec[] = [
  { left: '22.8%', top: '16.8%', size: 84, delay: '0s', duration: '4.6s' },
  { left: '15.8%', top: '24.5%', size: 58, delay: '-1.4s', duration: '5.1s' },
  { left: '31.4%', top: '16.5%', size: 50, delay: '-2.6s', duration: '4.8s' },
  { left: '14.5%', top: '36.5%', size: 42, delay: '-0.8s', duration: '5.4s' },
  { left: '79.4%', top: '18.5%', size: 86, delay: '-1.9s', duration: '4.5s' },
  { left: '85.1%', top: '28.5%', size: 54, delay: '-3.1s', duration: '5.0s' },
  { left: '55.8%', top: '39.5%', size: 58, delay: '-2.2s', duration: '4.9s' },
];

// Ground lanterns that pulse warmly
const GROUND_LANTERNS: { left: string; top: string; size: number; delay: string }[] = [
  { left: '39.0%', top: '79.5%', size: 68, delay: '0s' },
  { left: '62.2%', top: '90.0%', size: 78, delay: '-1.6s' },
  { left: '52.8%', top: '71.2%', size: 48, delay: '-0.9s' },
];

// Glowing fireflies drifting gracefully across the garden
const FIREFLIES: FireflySpec[] = [
  { left: '10%', top: '58%', size: 8, delay: '0s', duration: '9.5s', path: 'a' },
  { left: '18%', top: '44%', size: 7, delay: '-2.3s', duration: '11s', path: 'b' },
  { left: '28%', top: '36%', size: 8, delay: '-4.1s', duration: '10.2s', path: 'c' },
  { left: '36%', top: '62%', size: 6, delay: '-1.5s', duration: '8.8s', path: 'a' },
  { left: '46%', top: '28%', size: 7, delay: '-5.2s', duration: '12s', path: 'b' },
  { left: '58%', top: '54%', size: 8, delay: '-3.4s', duration: '9.8s', path: 'c' },
  { left: '68%', top: '40%', size: 7, delay: '-6.0s', duration: '10.6s', path: 'a' },
  { left: '76%', top: '64%', size: 9, delay: '-0.7s', duration: '11.4s', path: 'b' },
  { left: '84%', top: '48%', size: 7, delay: '-4.8s', duration: '9.2s', path: 'c' },
  { left: '90%', top: '70%', size: 8, delay: '-2.9s', duration: '10.4s', path: 'a' },
  { left: '24%', top: '74%', size: 7, delay: '-5.6s', duration: '11.8s', path: 'b' },
  { left: '64%', top: '22%', size: 6, delay: '-1.8s', duration: '9.0s', path: 'c' },
];

// Twinkling sparkles cycling bright and dim across the sky & sparkle ribbons
const SPARKLES: SparkleSpec[] = [
  { left: '12%', top: '22%', size: 12, delay: '0.1s', duration: '2.8s', kind: 'four' },
  { left: '27%', top: '28%', size: 10, delay: '1.2s', duration: '3.2s', kind: 'four' },
  { left: '39%', top: '20%', size: 14, delay: '0.6s', duration: '2.6s', kind: 'four' },
  { left: '48%', top: '14%', size: 11, delay: '1.8s', duration: '3.5s', kind: 'four' },
  { left: '61%', top: '26%', size: 13, delay: '0.9s', duration: '2.9s', kind: 'four' },
  { left: '73%', top: '16%', size: 11, delay: '2.2s', duration: '3.1s', kind: 'four' },
  { left: '88%', top: '24%', size: 13, delay: '1.5s', duration: '2.7s', kind: 'four' },
  { left: '16%', top: '66%', size: 11, delay: '0.4s', duration: '3.3s', kind: 'four' },
  { left: '82%', top: '78%', size: 12, delay: '1.9s', duration: '3.0s', kind: 'four' },
  { left: '33%', top: '42%', size: 5, delay: '0.5s', duration: '2.4s', kind: 'dot' },
  { left: '44%', top: '34%', size: 4, delay: '1.7s', duration: '2.9s', kind: 'dot' },
  { left: '53%', top: '18%', size: 5, delay: '0.8s', duration: '2.5s', kind: 'dot' },
  { left: '66%', top: '32%', size: 5, delay: '2.1s', duration: '3.2s', kind: 'dot' },
  { left: '71%', top: '58%', size: 4, delay: '1.1s', duration: '2.8s', kind: 'dot' },
  { left: '21%', top: '54%', size: 5, delay: '2.4s', duration: '3.0s', kind: 'dot' },
  { left: '86%', top: '62%', size: 4, delay: '0.3s', duration: '2.6s', kind: 'dot' },
];

// Soft rose bloom halos pulsing gently over the garden's roses & flowers
const FLOWER_BLOOMS: BloomSpec[] = [
  { left: '5.5%', top: '82%', size: 44, delay: '0s', duration: '5.2s', color: 'rgba(255, 182, 210, 0.55)' },
  { left: '11.5%', top: '86%', size: 48, delay: '-1.8s', duration: '5.8s', color: 'rgba(255, 200, 218, 0.55)' },
  { left: '15.2%', top: '92%', size: 42, delay: '-3.1s', duration: '5.4s', color: 'rgba(255, 174, 206, 0.52)' },
  { left: '35.5%', top: '38%', size: 38, delay: '-0.9s', duration: '4.9s', color: 'rgba(255, 194, 218, 0.5)' },
  { left: '42.0%', top: '42%', size: 36, delay: '-2.6s', duration: '5.5s', color: 'rgba(255, 210, 224, 0.48)' },
  { left: '89.5%', top: '86%', size: 46, delay: '-1.2s', duration: '5.6s', color: 'rgba(255, 186, 214, 0.54)' },
  { left: '94.8%', top: '82%', size: 42, delay: '-3.7s', duration: '5.1s', color: 'rgba(255, 202, 222, 0.5)' },
  { left: '86.0%', top: '93%', size: 40, delay: '-2.1s', duration: '5.7s', color: 'rgba(255, 178, 208, 0.5)' },
];

// Gentle breeze-carried blossom petals drifting slowly downward
const DRIFTING_PETALS: PetalSpec[] = [
  { left: '12%', top: '-4%', size: 12, delay: '0s', duration: '12s' },
  { left: '26%', top: '-6%', size: 10, delay: '-3.5s', duration: '14s' },
  { left: '42%', top: '-5%', size: 11, delay: '-6.8s', duration: '13s' },
  { left: '62%', top: '-4%', size: 12, delay: '-2.1s', duration: '15s' },
  { left: '78%', top: '-6%', size: 10, delay: '-8.4s', duration: '12.5s' },
  { left: '91%', top: '-5%', size: 11, delay: '-5.2s', duration: '13.8s' },
];

export function GardenEffects() {
  return (
    <div className="garden-fx-layer" aria-hidden="true">
      {/* Breeze-swaying hanging lantern glow pendulums */}
      {HANGING_LANTERNS.map((l, idx) => (
        <div
          key={`hl-${idx}`}
          className="garden-lantern-pendulum"
          style={{
            left: l.left,
            top: l.top,
            animationDelay: l.delay,
            animationDuration: l.duration,
          }}
        >
          <span className="garden-lantern-cord" />
          <span
            className="garden-lantern-glow"
            style={{
              width: `${l.size}px`,
              height: `${l.size}px`,
              animationDelay: l.delay,
            }}
          />
        </div>
      ))}

      {/* Softly pulsing ground lanterns */}
      {GROUND_LANTERNS.map((l, idx) => (
        <span
          key={`gl-${idx}`}
          className="garden-ground-glow"
          style={{
            left: l.left,
            top: l.top,
            width: `${l.size}px`,
            height: `${l.size}px`,
            animationDelay: l.delay,
          }}
        />
      ))}

      {/* Blooming rose halos & subtle breathing flowers */}
      {FLOWER_BLOOMS.map((b, idx) => (
        <span
          key={`bl-${idx}`}
          className="garden-flower-bloom"
          style={{
            left: b.left,
            top: b.top,
            width: `${b.size}px`,
            height: `${b.size}px`,
            animationDelay: b.delay,
            animationDuration: b.duration,
            background: `radial-gradient(circle, ${b.color} 0%, rgba(255, 224, 236, 0.22) 48%, transparent 74%)`,
          }}
        >
          <svg viewBox="0 0 36 36" className="garden-bloom-svg" fill="none">
            <path
              d="M18 6 C22 10, 26 14, 18 18 C10 14, 14 10, 18 6 Z"
              fill="rgba(255, 198, 220, 0.55)"
            />
            <path
              d="M30 18 C26 22, 22 26, 18 18 C22 10, 26 14, 30 18 Z"
              fill="rgba(255, 180, 210, 0.5)"
            />
            <path
              d="M18 30 C14 26, 10 22, 18 18 C26 22, 22 26, 18 30 Z"
              fill="rgba(255, 194, 218, 0.5)"
            />
            <path
              d="M6 18 C10 14, 14 10, 18 18 C14 26, 10 22, 6 18 Z"
              fill="rgba(255, 178, 208, 0.48)"
            />
            <circle cx="18" cy="18" r="2.6" fill="rgba(255, 235, 175, 0.85)" />
          </svg>
        </span>
      ))}

      {/* Sparkling bright-and-dim stars & dots */}
      {SPARKLES.map((s, idx) => (
        <span
          key={`sp-${idx}`}
          className={`garden-sparkle ${s.kind === 'four' ? 'garden-sparkle--four' : 'garden-sparkle--dot'}`}
          style={{
            left: s.left,
            top: s.top,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: s.delay,
            animationDuration: s.duration,
          }}
        >
          {s.kind === 'four' && (
            <svg viewBox="0 0 24 24" fill="currentColor" width="100%" height="100%">
              <path d="M12 0 L14.4 9.6 L24 12 L14.4 14.4 L12 24 L9.6 14.4 L0 12 L9.6 9.6 Z" />
            </svg>
          )}
        </span>
      ))}

      {/* Floating, glowing fireflies moving organically across the garden */}
      {FIREFLIES.map((f, idx) => (
        <span
          key={`ff-${idx}`}
          className={`garden-firefly garden-firefly--${f.path}`}
          style={{
            left: f.left,
            top: f.top,
            width: `${f.size}px`,
            height: `${f.size}px`,
            animationDelay: f.delay,
            animationDuration: f.duration,
          }}
        />
      ))}

      {/* Soft pink blossom petals drifting in the breeze */}
      {DRIFTING_PETALS.map((p, idx) => (
        <span
          key={`pt-${idx}`}
          className="garden-petal"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}
    </div>
  );
}
