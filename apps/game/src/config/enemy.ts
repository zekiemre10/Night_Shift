import { createConfig } from './mutable';

/** Dusman sabitleri. */
export const ENEMY_DEFAULTS = {
  /** Hareket hizi (px/s) — oyuncudan yavas olmali ki kacis mumkun olsun. */
  speed: 120,

  /** Can. */
  maxHealth: 30,

  /** Oyuncuya degdiginde verdigi hasar. */
  contactDamage: 10,

  /** Iki dogum arasindaki sure (ms). */
  spawnIntervalMs: 2000,

  /** Ayni anda ekranda bulunabilecek azami dusman sayisi. */
  maxConcurrent: 12,

  /** Oyuncuyu bu mesafeden (px) fark eder ve takibe baslar. */
  aggroRadius: 260,

  /** Olunce dusurdugu puan. */
  scoreValue: 10,
} as const;

export type EnemyConfig = typeof ENEMY_DEFAULTS;

export const ENEMY = createConfig(ENEMY_DEFAULTS);
