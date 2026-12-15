const SPOTS = [
  { x: 336, y: 88 },
  { x: 784, y: 184 },
  { x: 200, y: 552 }
];

export default class Items {
  constructor(scene) {
    this.scene = scene;
    this.collected = 0;
    this.total = SPOTS.length;
    this.gems = SPOTS.map((spot) => {
      const gem = scene.add.image(spot.x, spot.y, 'gem');
      gem.setScale(0.4);
      gem.setOrigin(0.5, 0.85);
      gem.setDepth(1);
      scene.tweens.add({
        targets: gem,
        y: spot.y - 6,
        duration: 800,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });
      return gem;
    });
  }

  update(playerSprite, onCollect) {
    for (let i = this.gems.length - 1; i >= 0; i -= 1) {
      const gem = this.gems[i];
      const dx = playerSprite.x - gem.x;
      const dy = playerSprite.y - gem.y;
      if (dx * dx + dy * dy > 40 * 40) {
        continue;
      }
      this.gems.splice(i, 1);
      this.collected += 1;
      this.scene.tweens.killTweensOf(gem);
      const x = gem.x;
      const y = gem.y;
      gem.destroy();
      onCollect(x, y);
    }
  }
}
