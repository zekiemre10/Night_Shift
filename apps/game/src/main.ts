import Phaser from 'phaser';
import { gameConfig } from '@/config/game.config';

/**
 * Oyunun giris noktasi. Burada sadece Phaser baslatilir;
 * her turlu ayar @/config/game.config.ts icinde durur.
 */
const game = new Phaser.Game(gameConfig);

export default game;
