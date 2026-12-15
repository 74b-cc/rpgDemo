import Phaser from 'phaser';
import LogoScene from './scenes/logo';
import GameScene from './scenes/game';

const config = {
  type: Phaser.AUTO,
  parent: 'rpg',
  width: 960,
  height: 640,
  pixelArt: true,
  backgroundColor: '#111814',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 0 },
      debug: false
    }
  },
  scene: [LogoScene, GameScene]
};

window.__GAME__ = new Phaser.Game(config);
