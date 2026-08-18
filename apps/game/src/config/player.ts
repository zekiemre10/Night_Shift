import { createConfig } from './mutable';

/**
 * Oyuncu sabitleri. Hiz birimleri saniye basina piksel (px/s) — kare basina
 * degil; FPS dususunde oyun yavaslamasin diye her yerde delta ile carpiyoruz.
 *
 * Denge degerleri; kesin degerler oynanis testiyle GAME-44'te ayarlanacak.
 */
export const PLAYER_DEFAULTS = {
  /** Yatay/dikey hareket hizi (px/s). */
  speed: 250,

  /** Baslangic ve azami can. */
  maxHealth: 100,

  /** Hasar aldiktan sonra dokunulmazlik suresi (ms). */
  invulnerabilityMs: 800,

  /** Carpisma yaricapi (px) — gorsel boyuttan bagimsiz tutuluyor. */
  hitboxRadius: 18,

  /** Bolum basina can hakki. */
  lives: 3,
} as const;

export type PlayerConfig = typeof PLAYER_DEFAULTS;

/** Oyun kodunun okudugu nesne. Sihirli sayi yerine PLAYER.speed yazilir. */
export const PLAYER = createConfig(PLAYER_DEFAULTS);
