import { createConfig } from './mutable';

/**
 * Vurus, hasar ve bekleme sureleri. Sure birimleri milisaniye (ms),
 * hiz birimleri px/s.
 */
export const COMBAT_DEFAULTS = {
  /** Temel vurus hasari. */
  attackDamage: 10,

  /** Iki vurus arasindaki en kisa sure (ms). */
  attackCooldownMs: 350,

  /** Merminin hizi (px/s). */
  projectileSpeed: 400,

  /** Mermi ekranda kalmadan once yasadigi sure (ms). */
  projectileLifetimeMs: 1200,

  /** Kritik vurus olasiligi (0-1). */
  criticalChance: 0.05,

  /** Kritik vurusun hasar carpani. */
  criticalMultiplier: 2,

  /** Vurus aninda ekran sarsintisinin suresi (ms). 0 = kapali. */
  hitShakeMs: 60,
} as const;

export type CombatConfig = typeof COMBAT_DEFAULTS;

export const COMBAT = createConfig(COMBAT_DEFAULTS);
