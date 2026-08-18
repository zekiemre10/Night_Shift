/**
 * Yapilandirma katmaninin tek giris noktasi.
 *
 * Oyun kodu sabitleri HER ZAMAN buradan okur:
 *
 *   import { PLAYER, COMBAT } from '@/config';
 *
 * Sihirli sayi yasak: 250 yerine PLAYER.speed yazilir. Boylece denge ayari
 * yapmak icin kod aramak gerekmiyor, tek dosya degistiriliyor.
 *
 * Not: Phaser motor yapilandirmasi (game.config.ts) bilerek buraya dahil
 * edilmedi — sahne import ettigi icin dairesel import olusturuyor.
 * Onu dogrudan '@/config/game.config' yolundan al.
 */

export * from './mutable';
export * from './viewport';
export * from './player';
export * from './combat';
export * from './enemy';
export * from './room';
export * from './dev';

import { COMBAT, COMBAT_DEFAULTS } from './combat';
import { DEV_SCENE, DEV_SCENE_DEFAULTS } from './dev';
import { ENEMY, ENEMY_DEFAULTS } from './enemy';
import { applyConfigOverrides, resetConfig } from './mutable';
import { PLAYER, PLAYER_DEFAULTS } from './player';
import { ROOM, ROOM_DEFAULTS } from './room';

/** Tum yapilandirma tek nesnede — gezinmek ve konsola acmak icin. */
export const CONFIG = {
  PLAYER,
  COMBAT,
  ENEMY,
  ROOM,
  DEV_SCENE,
} as const;

/** Varsayilanlar; degistirilen bir degeri geri almak icin. */
export const CONFIG_DEFAULTS = {
  PLAYER: PLAYER_DEFAULTS,
  COMBAT: COMBAT_DEFAULTS,
  ENEMY: ENEMY_DEFAULTS,
  ROOM: ROOM_DEFAULTS,
  DEV_SCENE: DEV_SCENE_DEFAULTS,
} as const;

/** Tum yapilandirmayi varsayilanlara dondurur. */
export function resetAllConfig(): void {
  resetConfig(PLAYER, PLAYER_DEFAULTS);
  resetConfig(COMBAT, COMBAT_DEFAULTS);
  resetConfig(ENEMY, ENEMY_DEFAULTS);
  resetConfig(ROOM, ROOM_DEFAULTS);
  resetConfig(DEV_SCENE, DEV_SCENE_DEFAULTS);
}

declare global {
  interface Window {
    /** Sadece gelistirme modunda tanimli. Uretim derlemesinde yok. */
    NS_CONFIG?: {
      config: typeof CONFIG;
      defaults: typeof CONFIG_DEFAULTS;
      apply: typeof applyConfigOverrides;
      reset: typeof resetAllConfig;
    };
  }
}

/**
 * Gelistirme modunda yapilandirmayi tarayici konsoluna acar:
 *
 *   NS_CONFIG.config.PLAYER            -> degerleri oku
 *   NS_CONFIG.config.PLAYER.speed = 600 -> canli degistir
 *   NS_CONFIG.reset()                   -> varsayilanlara don
 *
 * import.meta.env.DEV uretim derlemesinde false oldugu icin bu blok
 * bundle'dan tamamen cikar.
 */
if (import.meta.env.DEV) {
  window.NS_CONFIG = {
    config: CONFIG,
    defaults: CONFIG_DEFAULTS,
    apply: applyConfigOverrides,
    reset: resetAllConfig,
  };
}
