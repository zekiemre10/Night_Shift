import { createConfig } from './mutable';

/**
 * GECICI — sadece DevScene'in gorselleri icin. DevScene GAME-11'de silinince
 * bu dosya da silinecek. Kalici HUD/tema sabitleri GAME-63 ile gelecek.
 *
 * Burada durmasinin sebebi: oyun kodunda ciplak sihirli sayi kalmasin.
 */
export const DEV_SCENE_DEFAULTS = {
  /** Kutunun kenar uzunlugu (px). */
  boxSize: 120,

  /** Kutunun saniyedeki donus miktari (radyan/s). */
  boxSpinRadPerSec: Math.PI * 0.5,

  boxColor: 0x4cc9f0,
  boxStrokeColor: 0xffffff,
  boxStrokeWidth: 2,
  boxStrokeAlpha: 0.35,

  /** Basligin kutu merkezinden dikey uzakligi (px). */
  captionOffsetY: 110,
  captionFontSize: '18px',
  captionColor: '#8d99ae',

  fpsX: 12,
  fpsY: 10,
  fpsFontSize: '16px',
  fpsColor: '#8bc34a',

  /** Sahne olceginin dogru calistigini gosteren kenarlik. */
  borderInset: 4,
  borderColor: 0x2a2f3a,
  borderWidth: 2,

  fontFamily: 'monospace',
} as const;

export type DevSceneConfig = typeof DEV_SCENE_DEFAULTS;

export const DEV_SCENE = createConfig(DEV_SCENE_DEFAULTS);
