import Phaser from 'phaser';
import createMap from '../map/map';
import Items from '../map/items';
import Player from '../players/player';
import Npc from '../players/npc';
import { UI_FONT } from '../players/action';

export default class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'game', active: false });
  }

  create() {
    this.lock = 280;
    this.dialogOpen = false;
    this.questDone = false;
    this.flashed = false;

    const layer = createMap(this);
    this.player = new Player(this, 144, 80);
    this.npc = new Npc(this, 420, 368, 110);
    this.items = new Items(this);

    this.physics.add.collider(this.player.sprite, layer);
    this.physics.add.collider(this.npc.sprite, layer);
    this.physics.add.collider(this.player.sprite, this.npc.sprite);

    this.cursors = this.input.keyboard.createCursorKeys();
    this.wasd = this.input.keyboard.addKeys({
      up: Phaser.Input.Keyboard.KeyCodes.W,
      left: Phaser.Input.Keyboard.KeyCodes.A,
      down: Phaser.Input.Keyboard.KeyCodes.S,
      right: Phaser.Input.Keyboard.KeyCodes.D
    });
    this.talkKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);
    this.escKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ESC);

    this.hud = this.add.text(16, 12, '', {
      fontFamily: UI_FONT,
      fontSize: '18px',
      color: '#ffe7a3',
      backgroundColor: 'rgba(12,24,16,0.78)',
      padding: { x: 12, y: 8 }
    }).setScrollFactor(0).setDepth(1901);

    this.add.rectangle(480, 622, 960, 36, 0x0c1810, 0.92)
      .setScrollFactor(0)
      .setDepth(1900);
    this.add.text(24, 612, '方向键 / WASD 移动      E / 空格 交谈', {
      fontFamily: UI_FONT,
      fontSize: '16px',
      color: '#d5e0d2'
    }).setScrollFactor(0).setDepth(1901);

    this.dialogBg = this.add.rectangle(480, 548, 900, 96, 0x102016, 0.94)
      .setStrokeStyle(2, 0xf0d78c, 0.95)
      .setScrollFactor(0)
      .setDepth(2000)
      .setVisible(false);
    this.dialogText = this.add.text(70, 516, '', {
      fontFamily: UI_FONT,
      fontSize: '20px',
      color: '#f6f3ea',
      wordWrap: { width: 820 },
      lineSpacing: 8
    }).setScrollFactor(0).setDepth(2001).setVisible(false);

    this.prompt = this.add.text(0, 0, 'E  交谈', {
      fontFamily: UI_FONT,
      fontSize: '14px',
      color: '#ffffff',
      backgroundColor: 'rgba(0,0,0,0.7)',
      padding: { x: 6, y: 3 }
    }).setOrigin(0.5, 1).setDepth(2000).setVisible(false);

    this.refreshHud();
    this.cameras.main.fadeIn(280, 0, 0, 0);
  }

  refreshHud() {
    const got = this.items.collected;
    const total = this.items.total;
    let extra = '';
    if (this.questDone) {
      extra = '    完成';
    } else if (got >= total) {
      extra = '    去找阿青';
    }
    this.hud.setText('红宝石  ' + got + ' / ' + total + extra);
  }

  npcLine() {
    if (this.items.collected >= this.items.total) {
      return '阿青：三颗都在。谢谢你，今天的风很轻。';
    }
    if (this.items.collected === 0) {
      return '阿青：草地里散着三颗红宝石，帮我捡回来好吗？';
    }
    const left = this.items.total - this.items.collected;
    return '阿青：还差 ' + left + ' 颗，就在这片草地里。';
  }

  openDialog() {
    this.dialogOpen = true;
    this.dialogText.setText(this.npcLine());
    this.dialogBg.setVisible(true);
    this.dialogText.setVisible(true);
    if (this.items.collected >= this.items.total) {
      this.questDone = true;
      this.refreshHud();
    }
  }

  closeDialog() {
    this.dialogOpen = false;
    this.dialogBg.setVisible(false);
    this.dialogText.setVisible(false);
  }

  onCollect(x, y) {
    const pop = this.add.text(x, y - 24, '+1', {
      fontFamily: UI_FONT,
      fontSize: '18px',
      color: '#ffd56a',
      stroke: '#3a2a08',
      strokeThickness: 3
    }).setOrigin(0.5).setDepth(3000);
    this.tweens.add({
      targets: pop,
      y: y - 52,
      alpha: 0,
      duration: 480,
      onComplete: function () {
        pop.destroy();
      }
    });
    if (!this.flashed && this.items.collected >= this.items.total) {
      this.flashed = true;
      this.cameras.main.flash(200, 255, 226, 150);
    }
    this.refreshHud();
  }

  distanceToNpc() {
    const player = this.player.sprite;
    const npc = this.npc.sprite;
    const dx = player.x - npc.x;
    const dy = player.y - npc.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  update(time, delta) {
    const locked = this.lock > 0;
    if (locked) {
      this.lock -= delta;
    }

    const interact = Phaser.Input.Keyboard.JustDown(this.talkKey)
      || Phaser.Input.Keyboard.JustDown(this.cursors.space);
    const esc = Phaser.Input.Keyboard.JustDown(this.escKey);
    const near = this.distanceToNpc() < 72;

    if (this.dialogOpen) {
      this.player.freeze();
      this.npc.paused = true;
      this.npc.faceToward(this.player.sprite);
      if (!locked && (interact || esc)) {
        this.closeDialog();
      }
    } else if (locked) {
      this.player.freeze();
      this.npc.paused = false;
    } else {
      this.player.update(this.cursors, this.wasd);
      this.npc.paused = false;
      this.items.update(this.player.sprite, (x, y) => this.onCollect(x, y));
      if (near && interact) {
        this.openDialog();
      }
    }

    this.npc.update();
    this.layoutPrompt(near && !this.dialogOpen && !locked);
  }

  layoutPrompt(show) {
    this.npc.label.setVisible(!show);
    if (!show) {
      this.prompt.setVisible(false);
      return;
    }
    const done = this.items.collected >= this.items.total;
    this.prompt.setText(done ? 'E  交付' : 'E  交谈');
    this.prompt.setPosition(this.npc.sprite.x, this.npc.sprite.y - 56);
    this.prompt.setDepth(this.npc.sprite.depth + 2);
    this.prompt.setVisible(true);
  }
}
