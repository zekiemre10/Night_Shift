import Phaser from 'phaser';
import { DEV_SCENE, PLAYER, ROOM } from '@/config';

/**
 * GECICI sahne — "iskelet ayakta mi?" sorusunu cevaplamak icin var.
 *
 * Ekranda hareket eden/donen bir kare ve FPS degeri gosterir. Gercek sahne
 * mimarisi (Boot / Preload / Menu / Game) GAME-11 ile gelecek ve bu sahne
 * silinecek. FPS gostergesi de gecici; kalici HUD GAME-63 paketinde.
 *
 * Kutu bilerek PLAYER.speed ile hareket ediyor: yapilandirma katmanindaki
 * bir degeri degistirmenin oyunda gorunur etkisi oldugunu kanitliyor.
 * Gercek oyuncu hareketi GAME-17'de gelecek.
 */
export class DevScene extends Phaser.Scene {
  static readonly KEY = 'DevScene';

  private box!: Phaser.GameObjects.Rectangle;
  private fpsText!: Phaser.GameObjects.Text;

  /** +1 saga, -1 sola. */
  private direction = 1;

  constructor() {
    super(DevScene.KEY);
  }

  create(): void {
    const { width, height } = this.scale;

    this.box = this.add.rectangle(
      width / 2,
      height / 2,
      DEV_SCENE.boxSize,
      DEV_SCENE.boxSize,
      DEV_SCENE.boxColor,
    );
    this.box.setStrokeStyle(
      DEV_SCENE.boxStrokeWidth,
      DEV_SCENE.boxStrokeColor,
      DEV_SCENE.boxStrokeAlpha,
    );

    this.add
      .text(width / 2, height / 2 + DEV_SCENE.captionOffsetY, 'Night Shift — bootstrap', {
        fontFamily: DEV_SCENE.fontFamily,
        fontSize: DEV_SCENE.captionFontSize,
        color: DEV_SCENE.captionColor,
      })
      .setOrigin(0.5);

    this.fpsText = this.add.text(DEV_SCENE.fpsX, DEV_SCENE.fpsY, 'FPS: --', {
      fontFamily: DEV_SCENE.fontFamily,
      fontSize: DEV_SCENE.fpsFontSize,
      color: DEV_SCENE.fpsColor,
    });

    // Sahne olceginin dogru calistigini gosteren kenarlik.
    this.add
      .rectangle(
        width / 2,
        height / 2,
        width - DEV_SCENE.borderInset,
        height - DEV_SCENE.borderInset,
      )
      .setStrokeStyle(DEV_SCENE.borderWidth, DEV_SCENE.borderColor);
  }

  override update(_time: number, delta: number): void {
    // Kare basina degil, gecen sureye gore hesapla: FPS dususunde hiz sabit kalir.
    const deltaSeconds = delta / 1000;

    this.box.rotation += deltaSeconds * DEV_SCENE.boxSpinRadPerSec;

    const halfBox = DEV_SCENE.boxSize / 2;
    const minX = ROOM.wallThickness + halfBox;
    const maxX = ROOM.width - ROOM.wallThickness - halfBox;

    this.box.x += this.direction * PLAYER.speed * deltaSeconds;

    if (this.box.x >= maxX) {
      this.box.x = maxX;
      this.direction = -1;
    } else if (this.box.x <= minX) {
      this.box.x = minX;
      this.direction = 1;
    }

    this.fpsText.setText(`FPS: ${Math.round(this.game.loop.actualFps)}`);
  }
}
