import Phaser from 'phaser';
import { DevScene } from '@/scenes/DevScene';
import { BACKGROUND_COLOR, GAME_HEIGHT, GAME_PARENT_ID, GAME_WIDTH } from './viewport';

/**
 * Phaser'in motor yapilandirmasi. Oynanis/denge sabitleri burada DEGIL,
 * player.ts / combat.ts / enemy.ts / room.ts icinde durur ve "@/config"
 * uzerinden okunur.
 *
 * Bu dosya bilerek config/index.ts'e dahil edilmedi: sahne import ettigi icin
 * barrel'a konursa dairesel import olusuyor.
 */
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
