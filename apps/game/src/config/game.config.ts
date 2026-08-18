import Phaser from 'phaser';
import { DevScene } from '@/scenes/DevScene';

/**
 * Sabit ic cozunurluk. Oyun mantigi HER ZAMAN bu koordinat sisteminde calisir;
 * farkli ekran boyutlarina uyum Scale.FIT ile sadece gorsel olarak yapilir.
 * Boylece "buyuk ekranda daha genis goruyorum" tarzi denge sorunlari olusmaz.
 */
export const GAME_WIDTH = 960;
export const GAME_HEIGHT = 540;

/** Tuvalin basildigi DOM elemani (index.html). */
export const GAME_PARENT_ID = 'game-root';

export const BACKGROUND_COLOR = '#0b0d13';

export const gameConfig: Phaser.Types.Core.GameConfig = {
  /**
   * AUTO degil WEBGL: hangi renderer'da oldugumuzu bilmek performans olcumu
   * icin onemli. WebGL yoksa canvas'a dusme davranisi GAME-83'te ele alinacak.
   */
  type: Phaser.WEBGL,
  parent: GAME_PARENT_ID,
  backgroundColor: BACKGROUND_COLOR,

  /** Placeholder sprite'lar bulaniklasmasin. */
  pixelArt: true,
  antialias: false,

  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: GAME_WIDTH,
    height: GAME_HEIGHT,
  },

  /** Gercek sahne mimarisi GAME-11 ile gelecek. */
  scene: [DevScene],
};
