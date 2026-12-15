import { createWalkAnims, showIdle, showWalk, UI_FONT } from './action';

const IDLE = {
  down: 1,
  left: 5,
  right: 9,
  up: 13
};

export default class Npc {
  constructor(scene, x, y, range) {
    this.direction = 'right';
    this.patrol = 'right';
    this.speed = 40;
    this.minX = x - range;
    this.maxX = x + range;
    this.paused = false;
    this.prevX = x;
    this.stuck = 0;

    createWalkAnims(scene, 'sheet-npc', 'npc', 4, false);

    this.sprite = scene.physics.add.sprite(x, y, 'sheet-npc', IDLE.down);
    this.sprite.setCollideWorldBounds(true);
    this.sprite.setImmovable(true);
    this.sprite.body.setAllowGravity(false);
    this.sprite.body.setSize(14, 14);
    this.sprite.body.setOffset(9, 32);
    this.sprite.setDepth(y);

    this.label = scene.add.text(x, y - 30, '阿青', {
      fontFamily: UI_FONT,
      fontSize: '14px',
      color: '#fff7d6',
      stroke: '#1a2a18',
      strokeThickness: 3
    }).setOrigin(0.5, 1).setDepth(y + 1);
  }

  faceToward(target) {
    const dx = target.x - this.sprite.x;
    const dy = target.y - this.sprite.y;
    if (Math.abs(dx) > Math.abs(dy)) {
      this.direction = dx < 0 ? 'left' : 'right';
    } else {
      this.direction = dy < 0 ? 'up' : 'down';
    }
  }

  update() {
    if (this.paused) {
      this.sprite.setVelocity(0, 0);
      showIdle(this.sprite, IDLE[this.direction]);
      this.prevX = this.sprite.x;
      this.stuck = 0;
      this.placeLabel();
      return;
    }

    if (this.direction !== 'left' && this.direction !== 'right') {
      this.direction = this.patrol;
    }

    if (Math.abs(this.sprite.x - this.prevX) < 0.2) {
      this.stuck += 1;
      if (this.stuck > 15) {
        this.direction = this.direction === 'left' ? 'right' : 'left';
        this.stuck = 0;
      }
    } else {
      this.stuck = 0;
    }

    if (this.sprite.x <= this.minX) this.direction = 'right';
    if (this.sprite.x >= this.maxX) this.direction = 'left';
    this.patrol = this.direction;

    const vx = this.direction === 'left' ? -this.speed : this.speed;
    this.sprite.setVelocity(vx, 0);
    showWalk(this.sprite, 'npc', this.direction);
    this.prevX = this.sprite.x;
    this.placeLabel();
  }

  placeLabel() {
    this.sprite.setDepth(this.sprite.y);
    this.label.setPosition(this.sprite.x, this.sprite.y - 30);
    this.label.setDepth(this.sprite.y + 1);
  }
}
