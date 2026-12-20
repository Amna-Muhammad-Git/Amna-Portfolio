interface LeafSpec {
  left: string;
  top: string;
  size: number;
  delay: string;
  duration: string;
  color: string;
}

interface CanopyBloomSpec {
  left: string;
  top: string;
  size: number;
  delay: string;
  duration: string;
  color: string;
}

interface ForestSparkSpec {
  left: string;
  top: string;
  size: number;
  delay: string;
  duration: string;
}

// Falling pastel autumn & blossom leaves drifting through the forest
const FALLING_LEAVES: LeafSpec[] = [
  { left: '8%', top: '-6%', size: 15, delay: '0s', duration: '11.5s', color: 'linear-gradient(135deg, #f7b6d2 0%, #e593a8 100%)' },
  { left: '19%', top: '-8%', size: 13, delay: '-3.2s', duration: '13.5s', color: 'linear-gradient(135deg, #ffd8a8 0%, #f0a875 100%)' },
  { left: '34%', top: '-5%', size: 12, delay: '-6.8s', duration: '12.2s', color: 'linear-gradient(135deg, #fde2ec 0%, #f4b2ca 100%)' },
  { left: '51%', top: '-7%', size: 14, delay: '-1.9s', duration: '14.0s', color: 'linear-gradient(135deg, #ffe3b8 0%, #e8b07d 100%)' },
  { left: '66%', top: '-6%', size: 13, delay: '-8.4s', duration: '11.8s', color: 'linear-gradient(135deg, #f8c6dc 0%, #dc8fb0 100%)' },
  { left: '79%', top: '-8%', size: 15, delay: '-4.6s', duration: '13.0s', color: 'linear-gradient(135deg, #d7e8c9 0%, #9ec494 100%)' },
  { left: '91%', top: '-5%', size: 13, delay: '-7.1s', duration: '12.6s', color: 'linear-gradient(135deg, #ffd4a8 0%, #f0a280 100%)' },
  { left: '43%', top: '-9%', size: 12, delay: '-9.8s', duration: '15.0s', color: 'linear-gradient(135deg, #fbe0ea 0%, #e8a8c2 100%)' },
];

// Soft tree-canopy blossom blooms glowing gently along left and right trees
const CANOPY_BLOOMS: CanopyBloomSpec[] = [
  { left: '12%', top: '14%', size: 120, delay: '0s', duration: '5.5s', color: 'rgba(255, 212, 224, 0.38)' },
  { left: '26%', top: '18%', size: 100, delay: '-2.1s', duration: '6.2s', color: 'rgba(255, 232, 186, 0.34)' },
  { left: '72%', top: '16%', size: 118, delay: '-1.3s', duration: '5.8s', color: 'rgba(255, 206, 220, 0.36)' },
  { left: '86%', top: '24%', size: 110, delay: '-3.4s', duration: '6.0s', color: 'rgba(255, 226, 178, 0.34)' },
  { left: '18%', top: '34%', size: 88, delay: '-2.8s', duration: '5.2s', color: 'rgba(210, 235, 198, 0.32)' },
  { left: '82%', top: '42%', size: 92, delay: '-0.9s', duration: '5.6s', color: 'rgba(255, 210, 226, 0.3)' },
];

// Delicate drifting forest light motes along the stream & trees
const FOREST_SPARKS: ForestSparkSpec[] = [
  { left: '14%', top: '62%', size: 7, delay: '0s', duration: '7.5s' },
  { left: '28%', top: '48%', size: 6, delay: '-2.4s', duration: '8.8s' },
  { left: '46%', top: '68%', size: 8, delay: '-4.1s', duration: '9.2s' },
  { left: '62%', top: '52%', size: 7, delay: '-1.7s', duration: '8.2s' },
  { left: '76%', top: '66%', size: 8, delay: '-3.5s', duration: '9.6s' },
  { left: '88%', top: '54%', size: 6, delay: '-5.2s', duration: '7.8s' },
  { left: '36%', top: '32%', size: 6, delay: '-0.8s', duration: '8.4s' },
  { left: '58%', top: '30%', size: 7, delay: '-2.9s', duration: '9.0s' },
];

export function ForestEffects() {
  return (
    <div className="forest-fx-layer" aria-hidden="true">
      {/* Gently blooming tree canopy glows */}
      {CANOPY_BLOOMS.map((b, idx) => (
        <span
          key={`cb-${idx}`}
          className="forest-canopy-bloom"
          style={{
            left: b.left,
            top: b.top,
            width: `${b.size}px`,
            height: `${b.size}px`,
            background: `radial-gradient(circle, ${b.color} 0%, transparent 72%)`,
            animationDelay: b.delay,
            animationDuration: b.duration,
          }}
        />
      ))}

      {/* Falling leaves gently tumbling down */}
      {FALLING_LEAVES.map((l, idx) => (
        <span
          key={`leaf-${idx}`}
          className="forest-falling-leaf"
          style={{
            left: l.left,
            top: l.top,
            width: `${l.size}px`,
            height: `${l.size * 0.72}px`,
            background: l.color,
            animationDelay: l.delay,
            animationDuration: l.duration,
          }}
        />
      ))}

      {/* Floating warm forest sparkles/pollen */}
      {FOREST_SPARKS.map((s, idx) => (
        <span
          key={`fs-${idx}`}
          className="forest-mote"
          style={{
            left: s.left,
            top: s.top,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: s.delay,
            animationDuration: s.duration,
          }}
        />
      ))}
    </div>
  );
}
