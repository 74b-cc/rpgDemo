import { createWalkAnims, showIdle, showWalk } from './action';

const IDLE = {
  down: 1,
  left: 4,
  right: 7,
  up: 10
};

export default class Player {
  constructor(scene, x, y) {
    this.direction = 'down';
    this.speed = 120;
    createWalkAnims(scene, 'sheet-hero', 'hero', 3, true);

    this.sprite = scene.physics.add.sprite(x, y, 'sheet-hero', IDLE.down);
    this.sprite.setCollideWorldBounds(true);
    this.sprite.body.setAllowGravity(false);
    this.sprite.body.setSize(14, 28);
    this.sprite.body.setOffset(9, 2);
    this.sprite.setDepth(y);
  }

  freeze() {
    this.sprite.setVelocity(0, 0);
    showIdle(this.sprite, IDLE[this.direction]);
    this.sprite.setDepth(this.sprite.y);
  }

  update(cursors, wasd) {
    const left = cursors.left.isDown || wasd.left.isDown;
    const right = cursors.right.isDown || wasd.right.isDown;
    const up = cursors.up.isDown || wasd.up.isDown;
    const down = cursors.down.isDown || wasd.down.isDown;

    let vx = 0;
    let vy = 0;
    if (left) vx -= 1;
    if (right) vx += 1;
    if (up) vy -= 1;
    if (down) vy += 1;

    if (vx !== 0 && vy !== 0) {
      const scale = Math.SQRT1_2;
      vx *= scale;
      vy *= scale;
    }

    this.sprite.setVelocity(vx * this.speed, vy * this.speed);

    if (vx === 0 && vy === 0) {
      showIdle(this.sprite, IDLE[this.direction]);
    } else if (Math.abs(vx) >= Math.abs(vy)) {
      this.direction = vx < 0 ? 'left' : 'right';
      showWalk(this.sprite, 'hero', this.direction);
    } else {
      this.direction = vy < 0 ? 'up' : 'down';
      showWalk(this.sprite, 'hero', this.direction);
    }

    this.sprite.setDepth(this.sprite.y);
  }
}
