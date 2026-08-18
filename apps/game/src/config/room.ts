import { createConfig } from './mutable';
import { GAME_HEIGHT, GAME_WIDTH } from './viewport';

/**
 * Oda/bolum sabitleri. Olculer oyunun sabit ic cozunurlugu (960x540)
 * koordinat sisteminde; ekran boyutu bu degerleri etkilemez.
 */
export const ROOM_DEFAULTS = {
  /** Oynanabilir alanin genisligi/yuksekligi (px). */
  width: GAME_WIDTH,
  height: GAME_HEIGHT,

  /** Duvar kalinligi (px). */
  wallThickness: 16,

  /** Kapi genisligi (px). */
  doorWidth: 96,

  /** Dogum noktalarinin duvara en yakin mesafesi (px). */
  spawnMargin: 48,

  /** Oda temizlendikten sonra kapinin acilma gecikmesi (ms). */
  clearDelayMs: 500,
} as const;

export type RoomConfig = typeof ROOM_DEFAULTS;

export const ROOM = createConfig(ROOM_DEFAULTS);
