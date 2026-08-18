import Phaser from 'phaser';

/**
 * GECICI sahne — "iskelet ayakta mi?" sorusunu cevaplamak icin var.
 *
 * Ekranda donen bir kare ve FPS degeri gosterir. Gercek sahne mimarisi
 * (Boot / Preload / Menu / Game) GAME-11 ile gelecek ve bu sahne silinecek.
 * FPS gostergesi de gecici; kalici HUD GAME-63 paketinde.
 */
export class DevScene extends Phaser.Scene {
  static readonly KEY = 'DevScene';

  private box!: Phaser.GameObjects.Rectangle;
  private fpsText!: Phaser.GameObjects.Text;

  constructor() {
    super(DevScene.KEY);
  }

  create(): void {
    const { width, height } = this.scale;

    this.box = this.add.rectangle(width / 2, height / 2, 120, 120, 0x4cc9f0);
    this.box.setStrokeStyle(2, 0xffffff, 0.35);

    this.add
      .text(width / 2, height / 2 + 110, 'Night Shift — bootstrap', {
        fontFamily: 'monospace',
        fontSize: '18px',
        color: '#8d99ae',
      })
      .setOrigin(0.5);

    this.fpsText = this.add.text(12, 10, 'FPS: --', {
      fontFamily: 'monospace',
      fontSize: '16px',
      color: '#8bc34a',
    });

    // Sahne olcegin degistigini kanitlamak icin kenarlik.
    this.add
      .rectangle(width / 2, height / 2, width - 4, height - 4)
      .setStrokeStyle(2, 0x2a2f3a);
  }

  override update(_time: number, delta: number): void {
    // Kare basina degil, gecen sureye gore don: FPS dususunde hiz sabit kalir.
    this.box.rotation += (delta / 1000) * Math.PI * 0.5;

    this.fpsText.setText(`FPS: ${Math.round(this.game.loop.actualFps)}`);
  }
}
