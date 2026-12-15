import Phaser from 'phaser';
import mapJson from '../assets/map.json';

const MAP_KEY = 'level';

export default function createMap(scene) {
  if (!scene.cache.tilemap.exists(MAP_KEY)) {
    scene.cache.tilemap.add(MAP_KEY, {
      format: Phaser.Tilemaps.Formats.TILED_JSON,
      data: mapJson
    });
  }

  const map = scene.make.tilemap({ key: MAP_KEY });
  const tileset = map.addTilesetImage('map-items', 'map-items', 32, 32, 0, 0);
  if (!tileset) {
    throw new Error('tileset map-items is missing');
  }

  const layer = map.createLayer(0, tileset, 0, 0);
  const grass = layer.getTileAt(5, 2);
  const walkable = grass ? grass.index : 1;
  // 只有草地能走，树丛、石头和屋子都挡住。
  layer.setCollisionByExclusion([-1, walkable]);
  layer.setDepth(0);

  scene.physics.world.setBounds(0, 0, map.widthInPixels, map.heightInPixels);
  scene.cameras.main.setBounds(0, 0, map.widthInPixels, map.heightInPixels);
  scene.cameras.main.roundPixels = true;

  return layer;
}
