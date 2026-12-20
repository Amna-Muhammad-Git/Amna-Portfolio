import { Howl, Howler } from 'howler';

export type SoundKey = 'lampClick' | 'chime' | 'pageFlip' | 'shimmer' | 'bookClose' | 'creak';

const SOUND_PATHS: Record<SoundKey, string[]> = {
  lampClick: ['./sfx/lamp-click.wav', './sfx/lamp-click.mp3'],
  chime: ['./sfx/chime.wav', './sfx/chime.mp3'],
  pageFlip: ['./sfx/page-flip.wav', './sfx/page-flip.mp3'],
  shimmer: ['./sfx/shimmer.wav', './sfx/shimmer.mp3'],
  bookClose: ['./sfx/book-close.wav', './sfx/book-close.mp3'],
  creak: ['./sfx/creak.wav', './sfx/creak.mp3'],
};

const SOUND_VOLUMES: Record<SoundKey, number> = {
  lampClick: 0.48,
  chime: 0.42,
  pageFlip: 0.38,
  shimmer: 0.32,
  bookClose: 0.44,
  creak: 0.36,
};

class StorybookAudio {
  private sounds = new Map<SoundKey, Howl>();
  private missing = new Set<SoundKey>();
  private unlocked = false;
  private muted = false;

  /**
   * Call strictly inside a user gesture handler (e.g., clicking the lamp or post box).
   * Audio never initializes or auto-plays before the first user click.
   */
  public unlock(): void {
    if (this.unlocked) return;
    this.unlocked = true;

    try {
      if (Howler.ctx && Howler.ctx.state === 'suspended') {
        void Howler.ctx.resume();
      }
      Howler.mute(this.muted);
    } catch {
      // Ignore Web Audio unlock errors silently
    }
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    try {
      Howler.mute(muted);
    } catch {
      // Ignore silently
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private getOrCreate(key: SoundKey): Howl | null {
    if (this.missing.has(key)) return null;
    const existing = this.sounds.get(key);
    if (existing) return existing;

    try {
      const howl = new Howl({
        src: SOUND_PATHS[key],
        volume: SOUND_VOLUMES[key],
        preload: true,
        onloaderror: () => {
          this.missing.add(key);
          this.sounds.delete(key);
        },
        onplayerror: () => {
          // Silently skip if browser refuses playback
        },
      });
      this.sounds.set(key, howl);
      return howl;
    } catch {
      this.missing.add(key);
      return null;
    }
  }

  public play(key: SoundKey, delayMs = 0): void {
    if (!this.unlocked || this.muted) return;

    const trigger = () => {
      if (this.muted) return;
      const howl = this.getOrCreate(key);
      if (!howl) return;
      try {
        howl.play();
      } catch {
        // Skip silently
      }
    };

    if (delayMs > 0) {
      window.setTimeout(trigger, delayMs);
    } else {
      trigger();
    }
  }

  public preloadAllAfterUnlock(): void {
    if (!this.unlocked) return;
    (Object.keys(SOUND_PATHS) as SoundKey[]).forEach((key) => {
      this.getOrCreate(key);
    });
  }
}

export const storybookAudio = new StorybookAudio();
