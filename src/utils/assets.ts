export const ASSETS = {
  roomDark: './assets/image-06.jpeg',
  roomLitOpen: './assets/image-05.jpeg',
  curtainLayer: './assets/curtain-layer.png',
  greetingBg: './assets/image-03.jpeg',
  aboutBg: './assets/image-07.jpeg',
  avatar: './assets/image-17.png',
  projects1Bg: './assets/image-08.jpeg',
  projects2Bg: './assets/image-01.jpeg',
  experienceBg: './assets/image-15.jpeg',
  skillsBg: './assets/image-16.jpeg',
  socialBg: './assets/image-14.jpeg',
  cvPdf: './assets/Amna_Muhammad_CV.pdf',
} as const;

export const FALLBACK_GRADIENT =
  'linear-gradient(135deg, #d9c2f0 0%, #f4c6dc 52%, #ffe3d1 100%)';

const loadedCache = new Set<string>();
const failedCache = new Set<string>();

/**
 * Preload an image safely, returning true if loaded or false if missing.
 * Logs a friendly warning on failure instead of crashing.
 */
export function preloadImage(src: string): Promise<boolean> {
  if (loadedCache.has(src)) return Promise.resolve(true);
  if (failedCache.has(src)) return Promise.resolve(false);

  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      loadedCache.add(src);
      resolve(true);
    };
    img.onerror = () => {
      failedCache.add(src);
      console.warn(`[Assets] Missing or failed image: ${src}. Using gradient fallback.`);
      resolve(false);
    };
    img.src = src;
  });
}

export function isImageFailed(src: string): boolean {
  return failedCache.has(src);
}

/**
 * Lazy-preload book page backgrounds after the room opens so navigation feels instant.
 */
export function preloadBookAssets(): void {
  const lazyList = [
    ASSETS.greetingBg,
    ASSETS.projects1Bg,
    ASSETS.experienceBg,
    ASSETS.skillsBg,
    ASSETS.socialBg,
  ];
  lazyList.forEach((src) => {
    void preloadImage(src);
  });
}
