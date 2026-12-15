const DIRECTIONS = ['down', 'left', 'right', 'up'];

export const UI_FONT = '"Microsoft YaHei", "PingFang SC", sans-serif';

export function createWalkAnims(scene, texture, prefix, framesPerDir, yoyo) {
  DIRECTIONS.forEach((dir, index) => {
    const key = prefix + '-walk-' + dir;
    if (scene.anims.exists(key)) {
      return;
    }
    const start = index * framesPerDir;
    scene.anims.create({
      key: key,
      frames: scene.anims.generateFrameNumbers(texture, {
        start: start,
        end: start + framesPerDir - 1
      }),
      frameRate: 8,
      yoyo: yoyo,
      repeat: -1
    });
  });
}

export function showWalk(sprite, prefix, direction) {
  sprite.anims.play(prefix + '-walk-' + direction, true);
}

export function showIdle(sprite, frame) {
  if (sprite.anims.isPlaying) {
    sprite.anims.stop();
  }
  if (Number(sprite.frame.name) !== frame) {
    sprite.setFrame(frame);
  }
}
