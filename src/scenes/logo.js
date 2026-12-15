import Phaser from 'phaser';
import heroImg from '../assets/hero.png';
import npcImg from '../assets/npc2.png';
import gemPng from '../assets/gem.png';
import mapItemsPng from '../assets/map-items.png';
import { UI_FONT } from '../players/action';

function assetUrl(file) {
  return typeof file === 'string' ? file : file.default;
}

export default class LogoScene extends Phaser.Scene {
  constructor() {
    super('logo');
  }

  preload() {
    this.load.spritesheet('sheet-hero', assetUrl(heroImg), {
      frameWidth: 32,
      frameHeight: 32
    });
    this.load.spritesheet('sheet-npc', assetUrl(npcImg), {
      frameWidth: 32,
      frameHeight: 48
    });
    this.load.image('map-items', assetUrl(mapItemsPng));
    this.load.image('gem', assetUrl(gemPng));
  }

  create() {
    this.started = false;
    this.cameras.main.setBackgroundColor('#214e32');

    const gem = this.add.image(480, 150, 'gem').setScale(0.85);
    this.tweens.add({
      targets: gem,
      y: 138,
      duration: 900,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    this.add.text(480, 268, '草地冒险', {
      fontFamily: UI_FONT,
      fontSize: '64px',
      color: '#f6f3ea'
    }).setOrigin(0.5);

    this.add.text(480, 338, '捡齐三颗红宝石，交给旅人阿青', {
      fontFamily: UI_FONT,
      fontSize: '22px',
      color: '#d7eccf'
    }).setOrigin(0.5);

    this.add.text(480, 392, '方向键或 WASD 移动    E 或空格交谈', {
      fontFamily: UI_FONT,
      fontSize: '18px',
      color: '#ffe7a3'
    }).setOrigin(0.5);

    const start = this.add.text(480, 470, '按任意键开始', {
      fontFamily: UI_FONT,
      fontSize: '22px',
      color: '#ffffff'
    }).setOrigin(0.5);

    this.tweens.add({
      targets: start,
      alpha: 0.25,
      duration: 700,
      yoyo: true,
      repeat: -1
    });

    this.input.keyboard.once('keydown', () => this.startGame());
    this.input.once('pointerdown', () => this.startGame());
  }

  startGame() {
    if (this.started) {
      return;
    }
    this.started = true;
    this.cameras.main.fadeOut(250, 0, 0, 0);
    this.cameras.main.once('camerafadeoutcomplete', () => {
      this.scene.start('game');
    });
  }
}
