import { publicAssetUrl } from './publicAssetUrl';
import { translateCatalogNameToPortuguese } from '../i18n/catalogPortuguese';

export type StorageCategory = 'chest' | 'table' | 'pedestal' | 'pet' | 'bed' | 'chair' | 'terrarium' | 'aquarium' | 'other' | 'station' | 'mechanism' | 'rail' | 'door' | 'gate' | 'wall' | 'wall_decoration' | 'floor' | 'bridge' | 'fence' | 'light' | 'nature';

export interface StorageItemOccupiedTile {
  x: number;
  y: number;
}

export interface StorageItemDefinition {
  id: string;
  nameEn: string;
  nameEs: string;
  namePt: string;
  category: StorageCategory;
  width: number;
  height: number;
  imageUrl: string;
  placementImageUrl?: string;
  spriteId?: string;
  color?: string;
  estimatedColor?: boolean;
  layer?: 'bridge' | 'floor' | 'rail' | 'fence' | 'wall' | 'wall_decoration' | 'object' | 'light';
  defaultLightRadius?: number;
  estimatedSize?: boolean;
  /** Draw the placed sprite at its original game pixel scale, anchored to its tile footprint. */
  renderAtNativeScale?: boolean;
  /** Visual sprite size in tiles, independent of the occupied placement footprint. */
  visualWidthTiles?: number;
  visualHeightTiles?: number;
  /** Sparse gameplay footprint. Omit to occupy the full width × height rectangle. */
  occupiedTiles?: readonly StorageItemOccupiedTile[];
}

type ItemSeed = [id: string, en: string, es: string, category: StorageCategory, width: number, height: number, estimated?: boolean];
type StorageItemInput = Omit<StorageItemDefinition, 'namePt'> & { namePt?: string };

const seeds: ItemSeed[] = [
  // The Storage items page states that single-wide chests are 1×1 tiles.
  ['chest', 'Chest', 'Cofre', 'chest', 1, 1],
  ['valentines-chest', "Valentine's Chest", 'Cofre de San Valentín', 'chest', 1, 1],
  ['eerie-chest', 'Eerie Chest', 'Cofre siniestro', 'chest', 1, 1],
  ['gingerbread-house-chest', 'Gingerbread House Chest', 'Cofre de casa de jengibre', 'chest', 1, 1],
  ['larva-hive-chest', 'Larva Hive Chest', 'Cofre de colmena de larvas', 'chest', 1, 1],
  ['ancient-chest', 'Ancient Chest', 'Cofre antiguo', 'chest', 1, 1],
  ['mold-covered-chest', 'Mold Covered Chest', 'Cofre cubierto de moho', 'chest', 1, 1],
  ['seashell-chest', 'Seashell Chest', 'Cofre de concha marina', 'chest', 1, 1],
  ['golden-ancient-chest', 'Golden Ancient Chest', 'Cofre antiguo dorado', 'chest', 1, 1],
  ['smoldering-chest', 'Smoldering Chest', 'Cofre humeante', 'chest', 1, 1],
  ['alien-tech-chest', 'Alien Tech Chest', 'Cofre de tecnología alienígena', 'chest', 1, 1],
  ['cultist-chest', 'Cultist Chest', 'Cofre de cultista', 'chest', 1, 1],
  ['copper-chest', 'Copper Chest', 'Cofre de cobre', 'chest', 1, 1],
  ['iron-chest', 'Iron Chest', 'Cofre de hierro', 'chest', 1, 1],
  ['scarlet-chest', 'Scarlet Chest', 'Cofre escarlata', 'chest', 1, 1],
  ['octarine-chest', 'Octarine Chest', 'Cofre de octarina', 'chest', 1, 1],
  ['galaxite-chest', 'Galaxite Chest', 'Cofre de galaxita', 'chest', 1, 1],
  ['solarite-chest', 'Solarite Chest', 'Cofre de solarita', 'chest', 1, 1],
  ['desert-queen-chest', 'Desert Queen Chest', 'Cofre de la Reina del Desierto', 'chest', 1, 1],
  ['desert-king-chest', 'Desert King Chest', 'Cofre del Rey del Desierto', 'chest', 1, 1],
  ['desert-prince-chest', 'Desert Prince Chest', 'Cofre del Príncipe del Desierto', 'chest', 1, 1],
  ['locked-copper-chest', 'Locked Copper Chest', 'Cofre de cobre cerrado', 'chest', 1, 1],
  ['locked-iron-chest', 'Locked Iron Chest', 'Cofre de hierro cerrado', 'chest', 1, 1],
  ['locked-scarlet-chest', 'Locked Scarlet Chest', 'Cofre escarlata cerrado', 'chest', 1, 1],
  ['locked-octarine-chest', 'Locked Octarine Chest', 'Cofre de octarina cerrado', 'chest', 1, 1],
  ['locked-galaxite-chest', 'Locked Galaxite Chest', 'Cofre de galaxita cerrado', 'chest', 1, 1],
  ['locked-solarite-chest', 'Locked Solarite Chest', 'Cofre de solarita cerrado', 'chest', 1, 1],

  // The Storage items page states that double-wide chests occupy 2×1 tiles.
  ['glurch-chest', 'Glurch Chest', 'Cofre de Glurch', 'chest', 2, 1],
  ['ghorm-chest', 'Ghorm Chest', 'Cofre de Ghorm', 'chest', 2, 1],
  ['king-slimes-chest', "King Slime's Chest", 'Cofre del Rey Slime', 'chest', 2, 1],
  ['hive-mother-chest', 'Hive Mother Chest', 'Cofre de la Madre de la Colmena', 'chest', 2, 1],
  ['haunted-hive-mother-chest', 'Haunted Hive Mother Chest', 'Cofre de la Madre de la Colmena encantada', 'chest', 2, 1],
  ['malugaz-chest', 'Malugaz Chest', 'Cofre de Malugaz', 'chest', 2, 1],
  ['titans-chest', "Titan's Chest", 'Cofre del Titán', 'chest', 2, 1],
  ['golden-titans-chest', "Golden Titan's Chest", 'Cofre dorado del Titán', 'chest', 2, 1],
  ['ivys-chest', "Ivy's Chest", 'Cofre de Ivy', 'chest', 2, 1],
  ['floating-titans-chest', "Floating Titan's Chest", 'Cofre del Titán flotante', 'chest', 2, 1],
  ['morpha-chest', "Morpha's Chest", 'Cofre de Morpha', 'chest', 2, 1],
  ['igneous-chest', "Igneous' Chest", 'Cofre de Igneous', 'chest', 2, 1],
  ['atlantean-worm-chest', 'Atlantean Worm Chest', 'Cofre del Gusano Atlanteano', 'chest', 2, 1],
  ['druidra-chest', 'Druidra Chest', 'Cofre de Druidra', 'chest', 2, 1],
  ['crydra-chest', 'Crydra Chest', 'Cofre de Crydra', 'chest', 2, 1],
  ['pyrdra-chest', 'Pyrdra Chest', 'Cofre de Pyrdra', 'chest', 2, 1],
  ['core-tech-chest', 'Core Tech Chest', 'Cofre tecnológico del Núcleo', 'chest', 2, 1],
  ['urschleims-chest', "Urschleim's Chest", 'Cofre de Urschleim', 'chest', 2, 1],
  ['colossal-cicada-chest', 'Colossal Cicada Chest', 'Cofre de cigarra colosal', 'chest', 2, 1],

  // Footprints transcribed from each item's Placeable field on the wiki.
  ['wood-table', 'Wood Table', 'Mesa de madera', 'table', 2, 2],
  ['caveling-table', 'Caveling Table', 'Mesa caveling', 'table', 2, 2],
  ['driftwood-table', 'Driftwood Table', 'Mesa de madera flotante', 'table', 2, 2],
  ['big-gold-edged-table', 'Big Gold-edged Table', 'Mesa grande con bordes dorados', 'table', 4, 2],
  ['gold-edged-table', 'Gold-edged Table', 'Mesa con bordes dorados', 'table', 3, 2],
  ['grimy-table', 'Grimy Table', 'Mesa mugrienta', 'table', 2, 2],
  ['easter-meadow-table', 'Easter Meadow Table', 'Mesa de pradera de Pascua', 'table', 2, 2],
  ['eerie-table', 'Eerie Table', 'Mesa siniestra', 'table', 2, 2],
  ['festive-table', 'Festive Table', 'Mesa festiva', 'table', 4, 2],

  ['pedestal', 'Pedestal', 'Pedestal', 'pedestal', 1, 1],
  ['stone-pedestal', 'Stone Pedestal', 'Pedestal de piedra', 'pedestal', 1, 1],
  ['blue-glass-pedestal', 'Blue Glass Pedestal', 'Pedestal de vidrio azul', 'pedestal', 1, 1],
  ['temple-pedestal', 'Temple Pedestal', 'Pedestal del templo', 'pedestal', 1, 1],
  ['easter-pedestal', 'Easter Pedestal', 'Pedestal de Pascua', 'pedestal', 1, 1],

  ['pet-bed', 'Pet Bed', 'Cama para mascota', 'pet', 1, 1],
  ['perch-pole', 'Perch Pole', 'Percha', 'pet', 1, 1],
  ['naptree-nook', 'Naptree Nook', 'Rincón del árbol siesta', 'pet', 1, 1],
  ['woof-cabin', 'Woof Cabin', 'Cabaña guau', 'pet', 1, 1],

  ['terrarium', 'Terrarium', 'Terrario', 'terrarium', 2, 2],
  ['wilderness-terrarium', 'Wilderness Terrarium', 'Terrario de la naturaleza', 'terrarium', 2, 2],
  ['beach-terrarium', 'Beach Terrarium', 'Terrario de playa', 'terrarium', 2, 2],
  ['desert-terrarium', 'Desert Terrarium', 'Terrario del desierto', 'terrarium', 2, 2],
  ['crystal-terrarium', 'Crystal Terrarium', 'Terrario de cristal', 'terrarium', 2, 2],
  ['passage-terrarium', 'Passage Terrarium', 'Terrario del Pasaje', 'terrarium', 2, 2],
  ['aquarium', 'Aquarium', 'Acuario', 'aquarium', 2, 2],
  ['wilderness-aquarium', 'Wilderness Aquarium', 'Acuario de la naturaleza', 'aquarium', 2, 2],
  ['sunken-aquarium', 'Sunken Aquarium', 'Acuario hundido', 'aquarium', 2, 2],
  ['rocky-aquarium', 'Rocky Aquarium', 'Acuario rocoso', 'aquarium', 2, 2],
  ['crystal-aquarium', 'Crystal Aquarium', 'Acuario de cristal', 'aquarium', 2, 2],
  ['passage-aquarium', 'Passage Aquarium', 'Acuario del Pasaje', 'aquarium', 2, 2],

  ['amalgam-basin', 'Amalgam Basin', 'Cuenca de amalgama', 'other', 5, 4],
  ['deceased-explorer', 'Deceased Explorer', 'Explorador fallecido', 'other', 1, 1],
  ['decorative-pot', 'Decorative Pot', 'Maceta decorativa', 'other', 1, 1],
  ['feeding-tray', 'Feeding Tray', 'Comedero', 'other', 3, 1],
  ['fishing-net-rack', 'Fishing Net Rack', 'Soporte para redes de pesca', 'other', 3, 1],
  ['mannequin', 'Mannequin', 'Maniquí', 'other', 1, 1],
  ['planter-box', 'Planter Box', 'Jardinera', 'other', 3, 1],
];

// Placed sprites use their Wiki pixel dimensions so tall or wide art can extend beyond the occupied tile footprint.
const wikiPlacedSpriteById: Partial<Record<string, string>> = {
  'advanced-automation-table': '/object-sprites/placed-advanced-automation-table.png',
  'alchemy-table': '/object-sprites/placed-alchemy-table.png',
  'alien-tech-chest': '/object-sprites/placed-alien-tech-chest.png',
  'amalgam-basin': '/object-sprites/placed-amalgam-basin.png',
  'ancient-chest': '/object-sprites/placed-ancient-chest.png',
  'anteverse-portal': '/object-sprites/placed-anteverse-portal.png',
  'aquarium': '/object-sprites/placed-aquarium.png',
  'arrow-sign': '/object-sprites/placed-arrow-sign.png',
  'atlantean-worm-chest': '/object-sprites/placed-atlantean-worm-chest.png',
  'automation-table': '/object-sprites/placed-automation-table.png',
  'basic-workbench': '/object-sprites/placed-basic-workbench.png',
  'beach-terrarium': '/object-sprites/placed-beach-terrarium.png',
  'bed': '/object-sprites/placed-bed.png',
  'big-gold-edged-table': '/object-sprites/placed-big-gold-edged-table.png',
  'blue-glass-pedestal': '/object-sprites/placed-blue-glass-pedestal.png',
  'boat-workbench': '/object-sprites/placed-boat-workbench.png',
  'campfire': '/object-sprites/placed-campfire.png',
  'candle': '/object-sprites/placed-candle.png',
  'candle-stack': '/object-sprites/placed-candle-stack.png',
  'carpenters-table': '/object-sprites/placed-carpenters-table.png',
  'cartography-table': '/object-sprites/placed-cartography-table.png',
  'caveling-bed': '/object-sprites/placed-caveling-bed.png',
  'caveling-chair': '/object-sprites/placed-caveling-chair.png',
  'caveling-stool': '/object-sprites/placed-caveling-stool.png',
  'caveling-table': '/object-sprites/placed-caveling-table.png',
  'caveling-throne': '/object-sprites/placed-caveling-throne.png',
  'caveling-toilet': '/object-sprites/placed-caveling-toilet.png',
  'chest': '/object-sprites/placed-chest.png',
  'colossal-cicada-chest': '/object-sprites/placed-colossal-cicada-chest.png',
  'cooking-pot': '/object-sprites/placed-cooking-pot.png',
  'copper-anvil': '/object-sprites/placed-copper-anvil.png',
  'copper-chest': '/object-sprites/placed-copper-chest.png',
  'copper-workbench': '/object-sprites/placed-copper-workbench.png',
  'core-tech-chest': '/object-sprites/placed-core-tech-chest.png',
  'cross-circuit': '/object-sprites/placed-cross-circuit.png',
  'crude-drill': '/object-sprites/placed-crude-drill.png',
  'crydra-chest': '/object-sprites/placed-crydra-chest.png',
  'crystal-aquarium': '/object-sprites/placed-crystal-aquarium.png',
  'crystal-terrarium': '/object-sprites/placed-crystal-terrarium.png',
  'cultist-chest': '/object-sprites/placed-cultist-chest.png',
  'deceased-explorer': '/object-sprites/placed-deceased-explorer.png',
  'decorative-pot': '/object-sprites/placed-decorative-pot.png',
  'delay-circuit': '/object-sprites/placed-delay-circuit.png',
  'desert-terrarium': '/object-sprites/placed-desert-terrarium.png',
  'distillery-table': '/object-sprites/placed-distillery-table.png',
  'dresser': '/object-sprites/placed-dresser.png',
  'driftwood-stool': '/object-sprites/placed-driftwood-stool.png',
  'driftwood-table': '/object-sprites/placed-driftwood-table.png',
  'drill': '/object-sprites/placed-drill.png',
  'druidra-chest': '/object-sprites/placed-druidra-chest.png',
  'easter-meadow-table': '/object-sprites/placed-easter-meadow-table.png',
  'easter-pedestal': '/object-sprites/placed-easter-pedestal.png',
  'easter-workbench': '/object-sprites/placed-easter-workbench.png',
  'eerie-chest': '/object-sprites/placed-eerie-chest.png',
  'eerie-dresser': '/object-sprites/placed-eerie-dresser.png',
  'eerie-stool': '/object-sprites/placed-eerie-stool.png',
  'eerie-table': '/object-sprites/placed-eerie-table.png',
  'egg-incubator': '/object-sprites/placed-egg-incubator.png',
  'electricity-generator': '/object-sprites/placed-electricity-generator.png',
  'electricity-stick': '/object-sprites/placed-electricity-stick.png',
  'electronics-table': '/object-sprites/placed-electronics-table.png',
  'feeding-tray': '/object-sprites/placed-feeding-tray.png',
  'festive-stool': '/object-sprites/placed-festive-stool.png',
  'festive-table': '/object-sprites/placed-festive-table.png',
  'festive-workbench': '/object-sprites/placed-festive-workbench.png',
  'fishing-net-rack': '/object-sprites/placed-fishing-net-rack.png',
  'fishing-workbench': '/object-sprites/placed-fishing-workbench.png',
  'floating-titans-chest': '/object-sprites/placed-floating-titans-chest.png',
  'floor-pillow': '/object-sprites/placed-floor-pillow.png',
  'furnace': '/object-sprites/placed-furnace.png',
  'fury-forge': '/object-sprites/placed-fury-forge.png',
  'galaxite-anvil': '/object-sprites/placed-galaxite-anvil.png',
  'galaxite-chest': '/object-sprites/placed-galaxite-chest.png',
  'galaxite-workbench': '/object-sprites/placed-galaxite-workbench.png',
  'ghorm-chest': '/object-sprites/placed-ghorm-chest.png',
  'gingerbread-house-chest': '/object-sprites/placed-gingerbread-house-chest.png',
  'glass-smelter': '/object-sprites/placed-glass-smelter.png',
  'glass-workbench': '/object-sprites/placed-glass-workbench.png',
  'glurch-chest': '/object-sprites/placed-glurch-chest.png',
  'go-kart-workbench': '/object-sprites/placed-go-kart-workbench.png',
  'gold-edged-table': '/object-sprites/placed-gold-edged-table.png',
  'golden-ancient-chest': '/object-sprites/placed-golden-ancient-chest.png',
  'golden-titans-chest': '/object-sprites/placed-golden-titans-chest.png',
  'grimy-table': '/object-sprites/placed-grimy-table.png',
  'haunted-hive-mother-chest': '/object-sprites/placed-haunted-hive-mother-chest.png',
  'hive-mother-chest': '/object-sprites/placed-hive-mother-chest.png',
  'igneous-chest': '/object-sprites/placed-igneous-chest.png',
  'iron-anvil': '/object-sprites/placed-iron-anvil.png',
  'iron-chest': '/object-sprites/placed-iron-chest.png',
  'iron-workbench': '/object-sprites/placed-iron-workbench.png',
  'ivys-chest': '/object-sprites/placed-ivys-chest.png',
  'jewelry-workbench': '/object-sprites/placed-jewelry-workbench.png',
  'key-casting-table': '/object-sprites/placed-key-casting-table.png',
  'king-slimes-chest': '/object-sprites/placed-king-slimes-chest.png',
  'laboratory-table': '/object-sprites/placed-laboratory-table.png',
  'lamp': '/object-sprites/placed-lamp.png',
  'lamp-post': '/object-sprites/placed-lamp-post.png',
  'larva-hive-chest': '/object-sprites/placed-larva-hive-chest.png',
  'lever': '/object-sprites/placed-lever.png',
  'little-helperling': '/object-sprites/placed-little-helperling.png',
  'livestock-workbench': '/object-sprites/placed-livestock-workbench.png',
  'locked-copper-chest': '/object-sprites/placed-locked-copper-chest.png',
  'locked-galaxite-chest': '/object-sprites/placed-locked-galaxite-chest.png',
  'locked-iron-chest': '/object-sprites/placed-locked-iron-chest.png',
  'locked-octarine-chest': '/object-sprites/placed-locked-octarine-chest.png',
  'locked-scarlet-chest': '/object-sprites/placed-locked-scarlet-chest.png',
  'locked-solarite-chest': '/object-sprites/placed-locked-solarite-chest.png',
  'logic-circuit': '/object-sprites/placed-logic-circuit.png',
  'loom': '/object-sprites/placed-loom.png',
  'malugaz-chest': '/object-sprites/placed-malugaz-chest.png',
  'mannequin': '/object-sprites/placed-mannequin.png',
  'metalcrafters-table': '/object-sprites/placed-metalcrafters-table.png',
  'mold-covered-chest': '/object-sprites/placed-mold-covered-chest.png',
  'mold-well': '/object-sprites/placed-mold-well.png',
  'morpha-chest': '/object-sprites/placed-morpha-chest.png',
  'music-workbench': '/object-sprites/placed-music-workbench.png',
  'naptree-nook': '/object-sprites/placed-naptree-nook.png',
  'octarine-anvil': '/object-sprites/placed-octarine-anvil.png',
  'octarine-chest': '/object-sprites/placed-octarine-chest.png',
  'octarine-workbench': '/object-sprites/placed-octarine-workbench.png',
  'painter-table': '/object-sprites/placed-painter-table.png',
  'passage-aquarium': '/object-sprites/placed-passage-aquarium.png',
  'passage-terrarium': '/object-sprites/placed-passage-terrarium.png',
  'pedestal': '/object-sprites/placed-pedestal.png',
  'perch-pole': '/object-sprites/placed-perch-pole.png',
  'pet-bed': '/object-sprites/placed-pet-bed.png',
  'planter-box': '/object-sprites/placed-planter-box.png',
  'portal': '/object-sprites/placed-portal.png',
  'pouch-workbench': '/object-sprites/placed-pouch-workbench.png',
  'pressure-plate': '/object-sprites/placed-pressure-plate.png',
  'proficient-jewelry-workbench': '/object-sprites/placed-proficient-jewelry-workbench.png',
  'pyrdra-chest': '/object-sprites/placed-pyrdra-chest.png',
  'railway-forge': '/object-sprites/placed-railway-forge.png',
  'relucite-smithing-table': '/object-sprites/placed-relucite-smithing-table.png',
  'robot-arm': '/object-sprites/placed-robot-arm.png',
  'salvage-repair-station': '/object-sprites/placed-salvage-repair-station.png',
  'samhain-workbench': '/object-sprites/placed-samhain-workbench.png',
  'scarlet-anvil': '/object-sprites/placed-scarlet-anvil.png',
  'scarlet-chest': '/object-sprites/placed-scarlet-chest.png',
  'scarlet-workbench': '/object-sprites/placed-scarlet-workbench.png',
  'seashell-chest': '/object-sprites/placed-seashell-chest.png',
  'sign': '/object-sprites/placed-sign.png',
  'smelter-kiln': '/object-sprites/placed-smelter-kiln.png',
  'smoldering-chest': '/object-sprites/placed-smoldering-chest.png',
  'solarite-anvil': '/object-sprites/placed-solarite-anvil.png',
  'solarite-chest': '/object-sprites/placed-solarite-chest.png',
  'solarite-workbench': '/object-sprites/placed-solarite-workbench.png',
  'sprinkler': '/object-sprites/placed-sprinkler.png',
  'stone-lantern': '/object-sprites/placed-stone-lantern.png',
  'stone-pedestal': '/object-sprites/placed-stone-pedestal.png',
  'table-saw': '/object-sprites/placed-table-saw.png',
  'temple-pedestal': '/object-sprites/placed-temple-pedestal.png',
  'temple-throne': '/object-sprites/placed-temple-throne.png',
  'terrarium': '/object-sprites/placed-terrarium.png',
  'tin-anvil': '/object-sprites/placed-tin-anvil.png',
  'tin-workbench': '/object-sprites/placed-tin-workbench.png',
  'titans-chest': '/object-sprites/placed-titans-chest.png',
  'torch': '/object-sprites/placed-torch.png',
  'upgrade-station': '/object-sprites/placed-upgrade-station.png',
  'urschleims-chest': '/object-sprites/placed-urschleims-chest.png',
  'valentine-crafting-table': '/object-sprites/placed-valentine-crafting-table.png',
  'valentines-chest': '/object-sprites/placed-valentines-chest.png',
  'wash-basin': '/object-sprites/placed-wash-basin.png',
  'water-well': '/object-sprites/placed-water-well.png',
  'wilderness-aquarium': '/object-sprites/placed-wilderness-aquarium.png',
  'wilderness-terrarium': '/object-sprites/placed-wilderness-terrarium.png',
  'wood-stool': '/object-sprites/placed-wood-stool.png',
  'wood-table': '/object-sprites/placed-wood-table.png',
  'woof-cabin': '/object-sprites/placed-woof-cabin.png',
};

const withWikiPlacedSprite = (item: StorageItemInput): StorageItemInput => {
  const placementImageUrl = wikiPlacedSpriteById[item.id];
  return placementImageUrl
    ? { ...item, placementImageUrl, renderAtNativeScale: true }
    : item;
};

const withPublicAssetUrls = (item: StorageItemInput): StorageItemDefinition => ({
  ...item,
  namePt: item.namePt ?? translateCatalogNameToPortuguese(item.nameEs),
  imageUrl: publicAssetUrl(item.imageUrl),
  ...(item.placementImageUrl ? { placementImageUrl: publicAssetUrl(item.placementImageUrl) } : {}),
});

const coreOccupiedTiles: StorageItemOccupiedTile[] = [
  ...Array.from({ length: 5 }, (_, row) => Array.from({ length: 5 }, (_, column) => ({ x: column + 7, y: row + 5 }))).flat(),
  ...Array.from({ length: 3 }, (_, row) => Array.from({ length: 3 }, (_, column) => ({ x: column + 8, y: row }))).flat(),
  ...Array.from({ length: 3 }, (_, row) => Array.from({ length: 3 }, (_, column) => ({ x: column, y: row + 4 }))).flat(),
  ...Array.from({ length: 3 }, (_, row) => Array.from({ length: 3 }, (_, column) => ({ x: column + 16, y: row + 4 }))).flat(),
  ...Array.from({ length: 3 }, (_, row) => Array.from({ length: 3 }, (_, column) => ({ x: column + 8, y: row + 10 }))).flat(),
];

/** The dedicated Core tool uses this item definition; it is intentionally omitted from the catalog. */
export const CORE_SPRITE_ITEM: StorageItemDefinition = withPublicAssetUrls({
  id: 'core-sprite',
  nameEn: 'Core',
  nameEs: 'Core',
  category: 'other',
  width: 19,
  height: 13,
  imageUrl: '/object-sprites/core-shrine.png',
  placementImageUrl: '/object-sprites/core-shrine.png',
  visualWidthTiles: 19,
  visualHeightTiles: 19 * 875 / 1215,
  occupiedTiles: coreOccupiedTiles,
});

const additionalStorageItems: StorageItemInput[] = [
  { id: 'plain-chest', nameEn: 'Plain Chest', nameEs: 'Cofre sencillo', category: 'chest', width: 1, height: 1, imageUrl: '/storage-items/plain-chest.png', color: '#9c7046', estimatedSize: true },
  { id: 'relucite-chest', nameEn: 'Relucite Chest', nameEs: 'Cofre de relucita', category: 'chest', width: 1, height: 1, imageUrl: '/storage-items/relucite-chest.png', spriteId: 'lootsprite_reluciteChest' },
  { id: 'locked-relucite-chest', nameEn: 'Locked Relucite Chest', nameEs: 'Cofre de relucita cerrado', category: 'chest', width: 1, height: 1, imageUrl: '/storage-items/locked-relucite-chest.png', spriteId: 'lootsprite_reluciteChestLocked' },
  { id: 'locked-desert-prince-chest', nameEn: 'Locked Desert Prince Chest', nameEs: 'Cofre cerrado del Príncipe del Desierto', category: 'chest', width: 1, height: 1, imageUrl: '/storage-items/locked-desert-prince-chest.png', color: '#aa8d56', estimatedSize: true },
  { id: 'locked-desert-queen-chest', nameEn: 'Locked Desert Queen Chest', nameEs: 'Cofre cerrado de la Reina del Desierto', category: 'chest', width: 1, height: 1, imageUrl: '/storage-items/locked-desert-queen-chest.png', color: '#aa8d56', estimatedSize: true },
  { id: 'locked-desert-king-chest', nameEn: 'Locked Desert King Chest', nameEs: 'Cofre cerrado del Rey del Desierto', category: 'chest', width: 1, height: 1, imageUrl: '/storage-items/locked-desert-king-chest.png', color: '#aa8d56', estimatedSize: true },
  { id: 'seasonal-calendar', nameEn: 'Seasonal Calendar', nameEs: 'Calendario estacional', category: 'wall_decoration', layer: 'wall_decoration', width: 1, height: 1, imageUrl: '/storage-items/seasonal-calendar.png', color: '#b39562', estimatedSize: true },
  { id: 'slime-oil-idol', nameEn: 'Slime Oil Idol', nameEs: 'Ídolo de aceite de slime', category: 'other', width: 1, height: 1, imageUrl: '/storage-items/slime-oil-idol.png', color: '#8f9d67', estimatedSize: true },
  { id: 'mysterious-idol', nameEn: 'Mysterious Idol', nameEs: 'Ídolo misterioso', category: 'other', width: 1, height: 1, imageUrl: '/storage-items/mysterious-idol.png', estimatedSize: true },
  { id: 'pile-of-chum-idol', nameEn: 'Pile of Chum Idol', nameEs: 'Ídolo de montón de carnada', category: 'other', width: 1, height: 1, imageUrl: '/storage-items/pile-of-chum-idol.png', color: '#87765c', estimatedSize: true },
  { id: 'nuclear-battery-idol', nameEn: 'Nuclear Battery Idol', nameEs: 'Ídolo de batería nuclear', category: 'other', width: 1, height: 1, imageUrl: '/storage-items/nuclear-battery-idol.png', color: '#73ad63', estimatedSize: true },
  { id: 'void-idol', nameEn: 'Void Idol', nameEs: 'Ídolo del Vacío', category: 'other', width: 1, height: 1, imageUrl: '/storage-items/void-idol.png', color: '#78559a', estimatedSize: true },
  { id: 'magic-mirror', nameEn: 'Magic Mirror', nameEs: 'Espejo mágico', category: 'other', width: 1, height: 1, imageUrl: '/storage-items/magic-mirror.png', estimatedSize: true },
  { id: 'training-dummy', nameEn: 'Training Dummy', nameEs: 'Muñeco de entrenamiento', category: 'other', width: 1, height: 1, imageUrl: '/storage-items/training-dummy.png', estimatedSize: true },
  { id: 'banner', nameEn: 'Banner', nameEs: 'Estandarte', category: 'wall_decoration', layer: 'wall_decoration', width: 1, height: 2, imageUrl: '/storage-items/banner.png', estimatedSize: true },
  { id: 'tapestry', nameEn: 'Tapestry', nameEs: 'Tapiz', category: 'wall_decoration', layer: 'wall_decoration', width: 2, height: 1, imageUrl: '/storage-items/tapestry.png', estimatedSize: true },
  { id: 'painting', nameEn: 'Painting', nameEs: 'Cuadro', category: 'wall_decoration', layer: 'wall_decoration', width: 1, height: 1, imageUrl: '/storage-items/painting.png', estimatedSize: true },
  { id: 'music-sheet-stand', nameEn: 'Music Sheet Stand', nameEs: 'Atril para partituras', category: 'other', width: 1, height: 1, imageUrl: '/storage-items/music-sheet-stand.png', estimatedSize: true },
  { id: 'tombstone', nameEn: 'Tombstone', nameEs: 'Lápida', category: 'other', width: 1, height: 1, imageUrl: '/storage-items/tombstone.png', color: '#858388', estimatedSize: true },
  { id: 'caveling-brute-plushie', nameEn: 'Caveling Brute Plushie', nameEs: 'Peluche de bruto caveling', category: 'other', width: 1, height: 1, imageUrl: '/storage-items/caveling-brute-plushie.png', color: '#9b8064', estimatedSize: true },
  { id: 'snowman', nameEn: 'Snowman', nameEs: 'Muñeco de nieve', category: 'other', width: 1, height: 1, imageUrl: '/storage-items/snowman.png', color: '#d5e4e8', estimatedSize: true },
  { id: 'snowball-pyramid', nameEn: 'Snowball Pyramid', nameEs: 'Pirámide de bolas de nieve', category: 'other', width: 2, height: 2, imageUrl: '/storage-items/snowball-pyramid.png', estimatedSize: true },
  { id: 'guardian-beast-statue', nameEn: 'Guardian Beast Statue', nameEs: 'Estatua de bestia guardiana', category: 'other', width: 1, height: 1, imageUrl: '/storage-items/guardian-beast-statue.png', color: '#c1a35f', estimatedSize: true },
  { id: 'decorative-skeleton', nameEn: 'Decorative Skeleton', nameEs: 'Esqueleto decorativo', category: 'other', width: 1, height: 1, imageUrl: '/storage-items/decorative-skeleton.png', color: '#c3bdaa', estimatedSize: true },
  { id: 'folding-screen', nameEn: 'Folding Screen', nameEs: 'Biombo', category: 'other', width: 2, height: 1, imageUrl: '/storage-items/folding-screen.png', color: '#ad7650', estimatedSize: true },
  { id: 'lucky-cat', nameEn: 'Lucky Cat', nameEs: 'Gato de la suerte', category: 'other', width: 1, height: 1, imageUrl: '/storage-items/lucky-cat.png', estimatedSize: true },
  { id: 'large-golden-egg', nameEn: 'Large Golden Egg', nameEs: 'Huevo dorado grande', category: 'other', width: 1, height: 1, imageUrl: '/storage-items/large-golden-egg.png', color: '#e2ba43', estimatedSize: true },
  { id: 'pink-rose-bouquet', nameEn: 'Pink Rose Bouquet', nameEs: 'Ramo de rosas rosas', category: 'other', width: 1, height: 1, imageUrl: '/storage-items/pink-rose-bouquet.png', estimatedSize: true },
  { id: 'white-rose-bouquet', nameEn: 'White Rose Bouquet', nameEs: 'Ramo de rosas blancas', category: 'other', width: 1, height: 1, imageUrl: '/storage-items/white-rose-bouquet.png', estimatedSize: true },
  { id: 'golden-rose-bouquet', nameEn: 'Golden Rose Bouquet', nameEs: 'Ramo de rosas doradas', category: 'other', width: 1, height: 1, imageUrl: '/storage-items/golden-rose-bouquet.png', estimatedSize: true },
  { id: 'winter-wreath-wall-decoration', nameEn: 'Winter Wreath Wall Decoration', nameEs: 'Corona invernal de pared', category: 'wall_decoration', layer: 'wall_decoration', width: 1, height: 1, imageUrl: '/storage-items/winter-wreath-wall-decoration.png', color: '#5f8e56', estimatedSize: true },
  { id: 'holiday-sock-wall-decoration', nameEn: 'Holiday Sock Wall Decoration', nameEs: 'Calcetín festivo de pared', category: 'wall_decoration', layer: 'wall_decoration', width: 1, height: 1, imageUrl: '/storage-items/holiday-sock-wall-decoration.png', color: '#b84d55', estimatedSize: true },
  { id: 'candy-cane-wall-decoration', nameEn: 'Candy Cane Wall Decoration', nameEs: 'Bastón de caramelo de pared', category: 'wall_decoration', layer: 'wall_decoration', width: 1, height: 1, imageUrl: '/storage-items/candy-cane-wall-decoration.png', color: '#d05c56', estimatedSize: true },
  { id: 'winter-candle-wall-decoration', nameEn: 'Winter Candle Wall Decoration', nameEs: 'Vela invernal de pared', category: 'wall_decoration', layer: 'wall_decoration', width: 1, height: 1, imageUrl: '/storage-items/winter-candle-wall-decoration.png', color: '#d9b879', estimatedSize: true },
  { id: 'snowflake-wall-decoration', nameEn: 'Snowflake Wall Decoration', nameEs: 'Copo de nieve de pared', category: 'wall_decoration', layer: 'wall_decoration', width: 1, height: 1, imageUrl: '/storage-items/snowflake-wall-decoration.png', color: '#abd2e4', estimatedSize: true },
  { id: 'mystic-knot-tassel', nameEn: 'Mystic Knot Tassel', nameEs: 'Borla de nudo místico', category: 'wall_decoration', layer: 'wall_decoration', width: 1, height: 1, imageUrl: '/storage-items/mystic-knot-tassel.png', spriteId: 'lootsprite_chineseWallKnot', estimatedSize: true },
  { id: 'wall-hearts', nameEn: 'Wall Hearts', nameEs: 'Corazones de pared', category: 'wall_decoration', layer: 'wall_decoration', width: 1, height: 1, imageUrl: '/storage-items/wall-hearts.png', spriteId: 'wallhearts_valentine_0', estimatedSize: true },
  { id: 'heart-painting', nameEn: 'Heart Painting', nameEs: 'Cuadro de corazones', category: 'wall_decoration', layer: 'wall_decoration', width: 1, height: 1, imageUrl: '/storage-items/heart-painting.png', color: '#cb6978', estimatedSize: true },
  { id: 'easter-garland', nameEn: 'Easter Garland', nameEs: 'Guirnalda de Pascua', category: 'wall_decoration', layer: 'wall_decoration', width: 2, height: 1, imageUrl: '/storage-items/easter-garland.png', estimatedSize: true },
  { id: 'haunted-hive-mother-summoning-idol', nameEn: 'Haunted Hive Mother Summoning Idol', nameEs: 'Ídolo de invocación de Madre de la Colmena encantada', category: 'other', width: 1, height: 1, imageUrl: '/storage-items/haunted-hive-mother-summoning-idol.png', color: '#77658d', estimatedSize: true },
];

export const STORAGE_ITEMS: StorageItemDefinition[] = [
  ...seeds.map(([id, nameEn, nameEs, category, width, height, estimatedSize]) => withWikiPlacedSprite({
  id,
  nameEn,
  nameEs,
  category,
  width,
  height,
  estimatedSize,
  imageUrl: `/storage-items/${id}.png`,
  })),
  ...additionalStorageItems.map(withWikiPlacedSprite),
].map(withPublicAssetUrls);

// Buildable wall segments and bridges. Wall pieces use flat colors in the planner.
const structureItems: StorageItemInput[] = [
  { id: 'wood-wall', nameEn: 'Wood Wall', nameEs: 'Pared de madera', category: 'wall', layer: 'wall', width: 1, height: 1, imageUrl: '', color: '#946933' },
  { id: 'stone-bricks-wall', nameEn: 'Stone Bricks Wall', nameEs: 'Pared de ladrillos de piedra', category: 'wall', layer: 'wall', width: 1, height: 1, imageUrl: '', color: '#6a6c72' },
  { id: 'scarlet-wall', nameEn: 'Scarlet Wall', nameEs: 'Pared escarlata', category: 'wall', layer: 'wall', width: 1, height: 1, imageUrl: '', color: '#902613' },
  { id: 'coral-wall', nameEn: 'Coral Wall', nameEs: 'Pared de coral', category: 'wall', layer: 'wall', width: 1, height: 1, imageUrl: '', color: '#ff7fcd' },
  { id: 'galaxite-wall', nameEn: 'Galaxite Wall', nameEs: 'Pared de galaxita', category: 'wall', layer: 'wall', width: 1, height: 1, imageUrl: '', color: '#dddddd' },
  { id: 'gleam-wood-wall', nameEn: 'Gleam Wood Wall', nameEs: 'Pared de madera resplandeciente', category: 'wall', layer: 'wall', width: 1, height: 1, imageUrl: '', color: '#0fa1ae' },
  { id: 'eerie-wall', nameEn: 'Eerie Wall', nameEs: 'Pared siniestra', category: 'wall', layer: 'wall', width: 1, height: 1, imageUrl: '', color: '#705582', estimatedColor: true },
  { id: 'paintable-wall', nameEn: 'Paintable Wall', nameEs: 'Pared pintable', category: 'wall', layer: 'wall', width: 1, height: 1, imageUrl: '', color: '#9aa5d4' },
  { id: 'paintable-wall-yellow', nameEn: 'Paintable Wall (Yellow)', nameEs: 'Pared pintable (amarilla)', category: 'wall', layer: 'wall', width: 1, height: 1, imageUrl: '', color: '#d4c22a' },
  { id: 'paintable-wall-green', nameEn: 'Paintable Wall (Green)', nameEs: 'Pared pintable (verde)', category: 'wall', layer: 'wall', width: 1, height: 1, imageUrl: '', color: '#40a910' },
  { id: 'paintable-wall-red', nameEn: 'Paintable Wall (Red)', nameEs: 'Pared pintable (roja)', category: 'wall', layer: 'wall', width: 1, height: 1, imageUrl: '', color: '#bb0a0a' },
  { id: 'paintable-wall-purple', nameEn: 'Paintable Wall (Purple)', nameEs: 'Pared pintable (morada)', category: 'wall', layer: 'wall', width: 1, height: 1, imageUrl: '', color: '#6d3189' },
  { id: 'paintable-wall-blue', nameEn: 'Paintable Wall (Blue)', nameEs: 'Pared pintable (azul)', category: 'wall', layer: 'wall', width: 1, height: 1, imageUrl: '', color: '#1c5dd8' },
  { id: 'paintable-wall-brown', nameEn: 'Paintable Wall (Brown)', nameEs: 'Pared pintable (marrón)', category: 'wall', layer: 'wall', width: 1, height: 1, imageUrl: '', color: '#7c3a1c' },
  { id: 'paintable-wall-white', nameEn: 'Paintable Wall (White)', nameEs: 'Pared pintable (blanca)', category: 'wall', layer: 'wall', width: 1, height: 1, imageUrl: '', color: '#9db4cb' },
  { id: 'paintable-wall-black', nameEn: 'Paintable Wall (Black)', nameEs: 'Pared pintable (negra)', category: 'wall', layer: 'wall', width: 1, height: 1, imageUrl: '', color: '#3e3e3e' },
  { id: 'paintable-wall-orange', nameEn: 'Paintable Wall (Orange)', nameEs: 'Pared pintable (naranja)', category: 'wall', layer: 'wall', width: 1, height: 1, imageUrl: '', color: '#e27929' },
  { id: 'paintable-wall-cyan', nameEn: 'Paintable Wall (Cyan)', nameEs: 'Pared pintable (cian)', category: 'wall', layer: 'wall', width: 1, height: 1, imageUrl: '', color: '#1fc1b3' },
  { id: 'paintable-wall-pink', nameEn: 'Paintable Wall (Pink)', nameEs: 'Pared pintable (rosa)', category: 'wall', layer: 'wall', width: 1, height: 1, imageUrl: '', color: '#f61e78' },
  { id: 'paintable-wall-grey', nameEn: 'Paintable Wall (Grey)', nameEs: 'Pared pintable (gris)', category: 'wall', layer: 'wall', width: 1, height: 1, imageUrl: '', color: '#83979f' },
  { id: 'thermite-wall', nameEn: 'Thermite Wall', nameEs: 'Pared de termita', category: 'wall', layer: 'wall', width: 1, height: 1, imageUrl: '', color: '#a94436', estimatedColor: true },
  { id: 'glass-wall', nameEn: 'Glass Wall', nameEs: 'Pared de vidrio', category: 'wall', layer: 'wall', width: 1, height: 1, imageUrl: '', color: '#8bbdca', estimatedColor: true },
  { id: 'thin-glass-wall', nameEn: 'Thin Glass Wall', nameEs: 'Pared de vidrio delgado', category: 'wall', layer: 'wall', width: 1, height: 1, imageUrl: '', color: '#a7d5df', estimatedColor: true },
  { id: 'straw-bale-wall', nameEn: 'Straw-bale Wall', nameEs: 'Pared de fardos de paja', category: 'wall', layer: 'wall', width: 1, height: 1, imageUrl: '', color: '#dbd489' },
  { id: 'explosives-deposit', nameEn: 'Explosives Deposit', nameEs: 'Depósito de explosivos', category: 'wall', layer: 'wall', width: 1, height: 1, imageUrl: '', color: '#c0171a' },
  { id: 'molten-wall', nameEn: 'Molten Wall', nameEs: 'Pared fundida', category: 'wall', layer: 'wall', width: 1, height: 1, imageUrl: '', color: '#cf5632', estimatedColor: true },
  { id: 'poison-berry-wall', nameEn: 'Poison Berry Wall', nameEs: 'Pared de bayas venenosas', category: 'wall', layer: 'wall', width: 1, height: 1, imageUrl: '', color: '#5c7339', estimatedColor: true },
  { id: 'wood-floor', nameEn: 'Wood Floor', nameEs: 'Suelo de madera', category: 'floor', layer: 'floor', width: 1, height: 1, imageUrl: '', color: '#c7944f' },
  { id: 'stone-floor', nameEn: 'Stone Floor', nameEs: 'Suelo de piedra', category: 'floor', layer: 'floor', width: 1, height: 1, imageUrl: '', color: '#81848c' },
  { id: 'paintable-floor', nameEn: 'Paintable Floor', nameEs: 'Suelo pintable', category: 'floor', layer: 'floor', width: 1, height: 1, imageUrl: '', color: '#aebdf1' },
  { id: 'scarlet-floor', nameEn: 'Scarlet Floor', nameEs: 'Suelo escarlata', category: 'floor', layer: 'floor', width: 1, height: 1, imageUrl: '', color: '#b23526' },
  { id: 'lit-floor', nameEn: 'Lit Floor', nameEs: 'Suelo iluminado', category: 'floor', layer: 'floor', width: 1, height: 1, imageUrl: '', color: '#9f9f9f', defaultLightRadius: 2 },
  { id: 'coral-floor', nameEn: 'Coral Floor', nameEs: 'Suelo de coral', category: 'floor', layer: 'floor', width: 1, height: 1, imageUrl: '', color: '#ef39c2' },
  { id: 'galaxite-floor', nameEn: 'Galaxite Floor', nameEs: 'Suelo de galaxita', category: 'floor', layer: 'floor', width: 1, height: 1, imageUrl: '', color: '#c5c5c5' },
  { id: 'glass-floor', nameEn: 'Glass Floor', nameEs: 'Suelo de vidrio', category: 'floor', layer: 'floor', width: 1, height: 1, imageUrl: '', color: '#89c7d2', estimatedColor: true },
  { id: 'woven-straw-floor', nameEn: 'Woven Straw Floor', nameEs: 'Suelo de paja tejida', category: 'floor', layer: 'floor', width: 1, height: 1, imageUrl: '', color: '#fff371' },
  { id: 'gleam-wood-floor', nameEn: 'Gleam Wood Floor', nameEs: 'Suelo de madera resplandeciente', category: 'floor', layer: 'floor', width: 1, height: 1, imageUrl: '', color: '#80f2ff' },
  { id: 'grimy-stone-floor', nameEn: 'Grimy Stone Floor', nameEs: 'Suelo de piedra mugrienta', category: 'floor', layer: 'floor', width: 1, height: 1, imageUrl: '', color: '#776d65', estimatedColor: true },
  { id: 'eerie-floor', nameEn: 'Eerie Floor', nameEs: 'Suelo siniestro', category: 'floor', layer: 'floor', width: 1, height: 1, imageUrl: '', color: '#78618b', estimatedColor: true },
  { id: 'rug', nameEn: 'Rug', nameEs: 'Alfombra', category: 'other', layer: 'object', width: 1, height: 1, imageUrl: '/floor-sprites/Rug.png', placementImageUrl: '/floor-sprites/Rug.png', renderAtNativeScale: true },
  { id: 'woven-mat', nameEn: 'Woven Mat', nameEs: 'Tapete tejido', category: 'other', layer: 'object', width: 1, height: 1, imageUrl: '/floor-sprites/WovenMat.png', placementImageUrl: '/floor-sprites/WovenMat.png', renderAtNativeScale: true },
  { id: 'heart-shaped-rug', nameEn: 'Heart-shaped Rug', nameEs: 'Alfombra de corazón', category: 'other', layer: 'object', width: 1, height: 1, imageUrl: '/floor-sprites/ValentineRug.png', placementImageUrl: '/floor-sprites/ValentineRug.png', renderAtNativeScale: true },
  { id: 'temple-decor-rug', nameEn: 'Temple Decor Rug', nameEs: 'Alfombra decorativa del templo', category: 'other', layer: 'object', width: 1, height: 1, imageUrl: '/floor-sprites/SmallTempleRug.png', placementImageUrl: '/floor-sprites/SmallTempleRug.png', renderAtNativeScale: true },
  { id: 'large-temple-decor-rug', nameEn: 'Large Temple Decor Rug', nameEs: 'Alfombra grande del templo', category: 'other', layer: 'object', width: 1, height: 1, imageUrl: '/floor-sprites/LargeTempleRug.png', placementImageUrl: '/floor-sprites/LargeTempleRug.png', renderAtNativeScale: true },
  { id: 'larvaskin-rug', nameEn: 'Larvaskin Rug', nameEs: 'Alfombra de piel de larva', category: 'other', layer: 'object', width: 1, height: 1, imageUrl: '/floor-sprites/LarvaskinRug.png', placementImageUrl: '/floor-sprites/LarvaskinRug.png', renderAtNativeScale: true },
  { id: 'hive-larvaskin-rug', nameEn: 'Hive Larvaskin Rug', nameEs: 'Alfombra de piel de larva de colmena', category: 'other', layer: 'object', width: 1, height: 1, imageUrl: '/floor-sprites/LarvaskinRugRed.png', placementImageUrl: '/floor-sprites/LarvaskinRugRed.png', renderAtNativeScale: true },
  { id: 'loose-flooring', nameEn: 'Loose Flooring', nameEs: 'Piso suelto', category: 'floor', layer: 'floor', width: 1, height: 1, imageUrl: '', color: '#b48467', estimatedColor: true },
  { id: 'rose-petal-flooring', nameEn: 'Rose Petal Flooring', nameEs: 'Piso de pétalos de rosa', category: 'floor', layer: 'floor', width: 1, height: 1, imageUrl: '', color: '#d988a9', estimatedColor: true },
  { id: 'daisy-flooring', nameEn: 'Daisy Flooring', nameEs: 'Piso de margaritas', category: 'floor', layer: 'floor', width: 1, height: 1, imageUrl: '', color: '#e8dfbd', estimatedColor: true },
  { id: 'wood-bridge', nameEn: 'Wood Bridge', nameEs: 'Puente de madera', category: 'bridge', layer: 'bridge', width: 1, height: 1, imageUrl: '', spriteId: 'lootsprite_bridgeWood', color: '#a17a4d' },
  { id: 'stone-bridge', nameEn: 'Stone Bridge', nameEs: 'Puente de piedra', category: 'bridge', layer: 'bridge', width: 1, height: 1, imageUrl: '', spriteId: 'lootsprite_bridgeStone', color: '#6a7780' },
  { id: 'scarlet-bridge', nameEn: 'Scarlet Bridge', nameEs: 'Puente escarlata', category: 'bridge', layer: 'bridge', width: 1, height: 1, imageUrl: '', spriteId: 'lootsprite_bridgeScarlet', color: '#9f3447' },
  { id: 'coral-bridge', nameEn: 'Coral Bridge', nameEs: 'Puente de coral', category: 'bridge', layer: 'bridge', width: 1, height: 1, imageUrl: '', spriteId: 'lootsprite_bridgeCoral', color: '#ce8291' },
  { id: 'galaxite-bridge', nameEn: 'Galaxite Bridge', nameEs: 'Puente de galaxita', category: 'bridge', layer: 'bridge', width: 1, height: 1, imageUrl: '', spriteId: 'lootsprite_bridgeGalaxite', color: '#5658a8' },
  { id: 'glass-bridge', nameEn: 'Glass Bridge', nameEs: 'Puente de vidrio', category: 'bridge', layer: 'bridge', width: 1, height: 1, imageUrl: '', spriteId: 'lootsprite_bridgeGlass', color: '#8bc7d3' },
  { id: 'gleam-wood-bridge', nameEn: 'Gleam Wood Bridge', nameEs: 'Puente de madera resplandeciente', category: 'bridge', layer: 'bridge', width: 1, height: 1, imageUrl: '', spriteId: 'lootsprite_bridgeGleamWood', color: '#68c9be' },
  { id: 'metal-grate', nameEn: 'Metal Grate', nameEs: 'Rejilla metálica', category: 'bridge', layer: 'bridge', width: 1, height: 1, imageUrl: '', spriteId: 'lootsprite_bridgeMetalGrate', color: '#798590' },
  { id: 'rail', nameEn: 'Rail', nameEs: 'Riel', category: 'rail', layer: 'rail', width: 1, height: 1, imageUrl: '/object-sprites/rail.png', color: '#7a7a7a' },
  { id: 'wood-fence', nameEn: 'Wood Fence', nameEs: 'Cerca de madera', category: 'fence', layer: 'fence', width: 1, height: 1, imageUrl: '', color: '#9c7046' },
  { id: 'stone-fence', nameEn: 'Stone Fence', nameEs: 'Cerca de piedra', category: 'fence', layer: 'fence', width: 1, height: 1, imageUrl: '', spriteId: 'lootsprite_stoneFence', color: '#727a7a' },
  { id: 'scarlet-fence', nameEn: 'Scarlet Fence', nameEs: 'Cerca escarlata', category: 'fence', layer: 'fence', width: 1, height: 1, imageUrl: '', color: '#9b3447' },
  { id: 'coral-fence', nameEn: 'Coral Fence', nameEs: 'Cerca de coral', category: 'fence', layer: 'fence', width: 1, height: 1, imageUrl: '', color: '#d48b9a' },
  { id: 'galaxite-fence', nameEn: 'Galaxite Fence', nameEs: 'Cerca de galaxita', category: 'fence', layer: 'fence', width: 1, height: 1, imageUrl: '', color: '#615bb3' },
  { id: 'gleam-wood-fence', nameEn: 'Gleam Wood Fence', nameEs: 'Cerca de madera resplandeciente', category: 'fence', layer: 'fence', width: 1, height: 1, imageUrl: '', color: '#61b9b1' },
  { id: 'torch', nameEn: 'Torch', nameEs: 'Antorcha', category: 'light', layer: 'light', width: 1, height: 1, imageUrl: '', spriteId: 'Torch', color: '#f7bd4b', defaultLightRadius: 4 },
  { id: 'campfire', nameEn: 'Campfire', nameEs: 'Fogata', category: 'light', layer: 'light', width: 1, height: 1, imageUrl: '/object-sprites/campfire-wiki.png', color: '#e48736', defaultLightRadius: 6 },
  { id: 'candle', nameEn: 'Candle', nameEs: 'Vela', category: 'light', layer: 'light', width: 1, height: 1, imageUrl: '/object-sprites/candle.png', color: '#f4d889', defaultLightRadius: 3 },
  { id: 'candle-stack', nameEn: 'Candle Stack', nameEs: 'Pila de velas', category: 'light', layer: 'light', width: 1, height: 1, imageUrl: '/object-sprites/candle-stack.png', color: '#f2d587', defaultLightRadius: 4 },
  { id: 'decorative-torch', nameEn: 'Decorative Torch', nameEs: 'Antorcha decorativa', category: 'light', layer: 'light', width: 1, height: 1, imageUrl: '/object-sprites/decorative-torch.png', color: '#f6b64b', defaultLightRadius: 4 },
  { id: 'lamp', nameEn: 'Lamp', nameEs: 'Lámpara', category: 'light', layer: 'light', width: 1, height: 1, imageUrl: '/object-sprites/lamp.png', color: '#e4c36a', defaultLightRadius: 5 },
  { id: 'lamp-post', nameEn: 'Lamp Post', nameEs: 'Poste de luz', category: 'light', layer: 'light', width: 1, height: 1, imageUrl: '', spriteId: 'lootsprite_lampPost', color: '#e4c36a', defaultLightRadius: 5 },
  { id: 'stone-lantern', nameEn: 'Stone Lantern', nameEs: 'Farol de piedra', category: 'light', layer: 'light', width: 1, height: 1, imageUrl: '', spriteId: 'lootsprite_stoneLantern', color: '#e6bd5a', defaultLightRadius: 5 },
  { id: 'soul-lantern', nameEn: 'Soul Lantern', nameEs: 'Farol de almas', category: 'light', layer: 'light', width: 1, height: 1, imageUrl: '', spriteId: 'lootsprite_soulLantern', color: '#79b6cf', defaultLightRadius: 5 },
  { id: 'chinese-lantern', nameEn: 'Chinese Lantern', nameEs: 'Farol chino', category: 'light', layer: 'light', width: 1, height: 1, imageUrl: '', spriteId: 'lootsprite_chineseLantern', color: '#d97758', defaultLightRadius: 5 },
  { id: 'chinese-wall-lantern', nameEn: 'Chinese Wall Lantern', nameEs: 'Farol chino de pared', category: 'wall_decoration', layer: 'wall_decoration', width: 1, height: 1, imageUrl: '', spriteId: 'lootsprite_chineseWallLantern', color: '#d97758', defaultLightRadius: 5 },
  { id: 'crystal-lamp', nameEn: 'Crystal Lamp', nameEs: 'Lámpara de cristal', category: 'light', layer: 'light', width: 1, height: 1, imageUrl: '/object-sprites/crystal-lamp.png', placementImageUrl: '/object-sprites/crystal-lamp-placed.png', renderAtNativeScale: true, color: '#78c3d9', defaultLightRadius: 6 },
  { id: 'aether-candelabra', nameEn: 'Aether Candelabra', nameEs: 'Candelabro de éter', category: 'light', layer: 'light', width: 1, height: 1, imageUrl: '/storage-items/aether-candelabra.png', color: '#81a9cc', estimatedSize: true },
  { id: 'alien-crystal-light', nameEn: 'Alien Crystal Light', nameEs: 'Luz de cristal alienígena', category: 'light', layer: 'light', width: 1, height: 1, imageUrl: '/storage-items/alien-crystal-light.png', color: '#63ced0', estimatedSize: true },
  { id: 'caveling-fireplace', nameEn: 'Caveling Fireplace', nameEs: 'Chimenea caveling', category: 'light', layer: 'light', width: 2, height: 1, visualWidthTiles: 2, visualHeightTiles: 2, imageUrl: '/storage-items/caveling-fireplace.png', color: '#d47a3a' },
  { id: 'easter-egg-lamp', nameEn: 'Easter Egg Lamp', nameEs: 'Lámpara de huevo de Pascua', category: 'light', layer: 'light', width: 1, height: 1, imageUrl: '/storage-items/easter-egg-lamp.png', color: '#edce79', estimatedSize: true },
  { id: 'paper-lantern', nameEn: 'Paper Lantern', nameEs: 'Farol de papel', category: 'light', layer: 'light', width: 1, height: 1, imageUrl: '/storage-items/paper-lantern.png', spriteId: 'lootsprite_chineseLantern', color: '#cf7855', estimatedSize: true },
  { id: 'festive-fireplace', nameEn: 'Festive Fireplace', nameEs: 'Chimenea festiva', category: 'light', layer: 'light', width: 2, height: 1, visualWidthTiles: 2, visualHeightTiles: 2, imageUrl: '/storage-items/festive-fireplace.png', color: '#ba7650' },
  { id: 'twisted-roots-torch', nameEn: 'Twisted Roots Torch', nameEs: 'Antorcha de raíces retorcidas', category: 'light', layer: 'light', width: 1, height: 1, imageUrl: '/storage-items/twisted-roots-torch.png', color: '#a7774a', estimatedSize: true },
  { id: 'sun-crystal', nameEn: 'Sun Crystal', nameEs: 'Cristal solar', category: 'light', layer: 'light', width: 1, height: 1, imageUrl: '/storage-items/sun-crystal.png', color: '#f2c95c', estimatedSize: true },
  { id: 'large-sun-crystal', nameEn: 'Large Sun Crystal', nameEs: 'Cristal solar grande', category: 'light', layer: 'light', width: 2, height: 2, imageUrl: '/storage-items/large-sun-crystal.png', placementImageUrl: '/storage-items/large-sun-crystal.png', renderAtNativeScale: true, color: '#f2c95c', estimatedSize: true },
  { id: 'blue-glowbug', nameEn: 'Blue Glowbug', nameEs: 'Luciérnaga azul', category: 'light', layer: 'light', width: 1, height: 1, imageUrl: '/storage-items/blue-glowbug.png', color: '#5ebdea', estimatedSize: true },
  { id: 'green-glowbug', nameEn: 'Green Glowbug', nameEs: 'Luciérnaga verde', category: 'light', layer: 'light', width: 1, height: 1, imageUrl: '/storage-items/green-glowbug.png', color: '#70c963', estimatedSize: true },
  { id: 'purple-glowbug', nameEn: 'Purple Glowbug', nameEs: 'Luciérnaga morada', category: 'light', layer: 'light', width: 1, height: 1, imageUrl: '/storage-items/purple-glowbug.png', color: '#a279d8', estimatedSize: true },
  { id: 'red-glowbug', nameEn: 'Red Glowbug', nameEs: 'Luciérnaga roja', category: 'light', layer: 'light', width: 1, height: 1, imageUrl: '/storage-items/red-glowbug.png', color: '#dc6d66', estimatedSize: true },
  { id: 'yellow-glowbug', nameEn: 'Yellow Glowbug', nameEs: 'Luciérnaga amarilla', category: 'light', layer: 'light', width: 1, height: 1, imageUrl: '/storage-items/yellow-glowbug.png', color: '#dfd052', estimatedSize: true },
  { id: 'festive-wall-lights', nameEn: 'Festive Wall Lights', nameEs: 'Luces festivas de pared', category: 'wall_decoration', layer: 'wall_decoration', width: 2, height: 1, imageUrl: '/storage-items/festive-wall-lights.png', color: '#e6c463', estimatedSize: true },
  { id: 'paintable-festive-wall-lights', nameEn: 'Paintable Festive Wall Lights', nameEs: 'Luces festivas de pared pintables', category: 'wall_decoration', layer: 'wall_decoration', width: 2, height: 1, imageUrl: '/storage-items/paintable-festive-wall-lights.png', color: '#e6c463', estimatedSize: true },
  { id: 'wall-light-bulb', nameEn: 'Wall Light Bulb', nameEs: 'Bombilla de pared', category: 'wall_decoration', layer: 'wall_decoration', width: 1, height: 1, imageUrl: '/storage-items/wall-light-bulb.png', color: '#d2b85e', estimatedSize: true },
  { id: 'wall-paper-lantern', nameEn: 'Wall Paper Lantern', nameEs: 'Farol de papel de pared', category: 'wall_decoration', layer: 'wall_decoration', width: 1, height: 1, imageUrl: '/storage-items/wall-paper-lantern.png', spriteId: 'lootsprite_chineseWallLantern', estimatedSize: true },
  { id: 'wood-door', nameEn: 'Wood Door', nameEs: 'Puerta de madera', category: 'door', layer: 'wall', width: 1, height: 1, imageUrl: '/storage-items/wood-door.png', color: '#9c7046' },
  { id: 'stone-door', nameEn: 'Stone Door', nameEs: 'Puerta de piedra', category: 'door', layer: 'wall', width: 1, height: 1, imageUrl: '/storage-items/stone-door.png', color: '#727a7a' },
  { id: 'electrical-door', nameEn: 'Electrical Door', nameEs: 'Puerta eléctrica', category: 'door', layer: 'wall', width: 1, height: 1, imageUrl: '/storage-items/electrical-door.png', color: '#5793a8' },
  { id: 'scarlet-door', nameEn: 'Scarlet Door', nameEs: 'Puerta escarlata', category: 'door', layer: 'wall', width: 1, height: 1, imageUrl: '/storage-items/scarlet-door.png', color: '#9b3447' },
  { id: 'coral-door', nameEn: 'Coral Door', nameEs: 'Puerta de coral', category: 'door', layer: 'wall', width: 1, height: 1, imageUrl: '/storage-items/coral-door.png', color: '#d48b9a' },
  { id: 'galaxite-door', nameEn: 'Galaxite Door', nameEs: 'Puerta de galaxita', category: 'door', layer: 'wall', width: 1, height: 1, imageUrl: '/storage-items/galaxite-door.png', color: '#615bb3' },
  { id: 'gleam-wood-door', nameEn: 'Gleam Wood Door', nameEs: 'Puerta de madera resplandeciente', category: 'door', layer: 'wall', width: 1, height: 1, imageUrl: '/storage-items/gleam-wood-door.png', color: '#61b9b1' },
  { id: 'obsidian-door', nameEn: 'Obsidian Door', nameEs: 'Puerta de obsidiana', category: 'door', layer: 'wall', width: 1, height: 1, imageUrl: '/storage-items/obsidian-door.png', color: '#35413f' },
  { id: 'locked-obsidian-door', nameEn: 'Locked Obsidian Door', nameEs: 'Puerta de obsidiana cerrada', category: 'door', layer: 'wall', width: 1, height: 1, imageUrl: '/storage-items/locked-obsidian-door.png', color: '#35413f' },
  { id: 'wood-fence-gate', nameEn: 'Wood Fence Gate', nameEs: 'Portón de cerca de madera', category: 'gate', layer: 'fence', width: 1, height: 1, imageUrl: '', color: '#9c7046' },
  { id: 'stone-fence-gate', nameEn: 'Stone Fence Gate', nameEs: 'Portón de cerca de piedra', category: 'gate', layer: 'fence', width: 1, height: 1, imageUrl: '', spriteId: 'fence_gate_stone_0', color: '#727a7a' },
  { id: 'scarlet-fence-gate', nameEn: 'Scarlet Fence Gate', nameEs: 'Portón de cerca escarlata', category: 'gate', layer: 'fence', width: 1, height: 1, imageUrl: '', spriteId: 'fence_gate_scarlet_0', color: '#9b3447' },
  { id: 'coral-fence-gate', nameEn: 'Coral Fence Gate', nameEs: 'Portón de cerca de coral', category: 'gate', layer: 'fence', width: 1, height: 1, imageUrl: '', color: '#d48b9a' },
  { id: 'galaxite-fence-gate', nameEn: 'Galaxite Fence Gate', nameEs: 'Portón de cerca de galaxita', category: 'gate', layer: 'fence', width: 1, height: 1, imageUrl: '', color: '#615bb3' },
  { id: 'gleam-wood-fence-gate', nameEn: 'Gleam Wood Fence Gate', nameEs: 'Portón de cerca de madera resplandeciente', category: 'gate', layer: 'fence', width: 1, height: 1, imageUrl: '', color: '#61b9b1' },
];

export const STRUCTURE_ITEMS: StorageItemDefinition[] = structureItems.map(withPublicAssetUrls);

// Additional buildable furniture, stations and mechanisms. Wiki footprints are checked against each item's Placeable field when present.
const functionalItemDefinitions: StorageItemInput[] = [
  { id: 'basic-workbench', nameEn: 'Basic Workbench', nameEs: 'Banco de trabajo básico', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/basic-workbench.png', color: '#a47a4f' },
  { id: 'copper-workbench', nameEn: 'Copper Workbench', nameEs: 'Banco de trabajo de cobre', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/copper-workbench.png', color: '#b8764e' },
  { id: 'tin-workbench', nameEn: 'Tin Workbench', nameEs: 'Banco de trabajo de estaño', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/tin-workbench.png', color: '#87969a' },
  { id: 'iron-workbench', nameEn: 'Iron Workbench', nameEs: 'Banco de trabajo de hierro', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/iron-workbench.png', color: '#69747a' },
  { id: 'scarlet-workbench', nameEn: 'Scarlet Workbench', nameEs: 'Banco de trabajo escarlata', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/scarlet-workbench.png', color: '#9b3447' },
  { id: 'octarine-workbench', nameEn: 'Octarine Workbench', nameEs: 'Banco de trabajo de octarina', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/octarine-workbench.png', color: '#7659a8' },
  { id: 'galaxite-workbench', nameEn: 'Galaxite Workbench', nameEs: 'Banco de trabajo de galaxita', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/galaxite-workbench.png', color: '#615bb3' },
  { id: 'solarite-workbench', nameEn: 'Solarite Workbench', nameEs: 'Banco de trabajo de solarita', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/solarite-workbench.png', color: '#d5a349' },
  { id: 'alchemy-table', nameEn: 'Alchemy Table', nameEs: 'Mesa de alquimia', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/alchemy-table.png', color: '#765a71' },
  { id: 'laboratory-table', nameEn: 'Laboratory Table', nameEs: 'Mesa de laboratorio', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/laboratory-table.png', color: '#7f6a92' },
  { id: 'furnace', nameEn: 'Furnace', nameEs: 'Horno', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/furnace.png', color: '#b9653e' },
  { id: 'glass-smelter', nameEn: 'Glass Smelter', nameEs: 'Fundidora de vidrio', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/glass-smelter.png', color: '#83bac4' },
  { id: 'fury-forge', nameEn: 'Fury Forge', nameEs: 'Forja de furia', category: 'station', width: 2, height: 2, imageUrl: '/storage-items/fury-forge.png', color: '#cb633b' },
  { id: 'automation-table', nameEn: 'Automation Table', nameEs: 'Mesa de automatización', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/automation-table.png', color: '#73898a' },
  { id: 'cartography-table', nameEn: 'Cartography Table', nameEs: 'Mesa de cartografía', category: 'station', width: 2, height: 2, imageUrl: '/storage-items/cartography-table.png', color: '#91734f' },
  { id: 'copper-anvil', nameEn: 'Copper Anvil', nameEs: 'Yunque de cobre', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/copper-anvil.png', color: '#b8764e' },
  { id: 'tin-anvil', nameEn: 'Tin Anvil', nameEs: 'Yunque de estaño', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/tin-anvil.png', color: '#87969a' },
  { id: 'iron-anvil', nameEn: 'Iron Anvil', nameEs: 'Yunque de hierro', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/iron-anvil.png', color: '#69747a' },
  { id: 'scarlet-anvil', nameEn: 'Scarlet Anvil', nameEs: 'Yunque escarlata', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/scarlet-anvil.png', color: '#9b3447' },
  { id: 'octarine-anvil', nameEn: 'Octarine Anvil', nameEs: 'Yunque de octarina', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/octarine-anvil.png', color: '#7659a8' },
  { id: 'galaxite-anvil', nameEn: 'Galaxite Anvil', nameEs: 'Yunque de galaxita', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/galaxite-anvil.png', color: '#615bb3' },
  { id: 'solarite-anvil', nameEn: 'Solarite Anvil', nameEs: 'Yunque de solarita', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/solarite-anvil.png', color: '#d5a349' },
  { id: 'smelter-kiln', nameEn: 'Smelter Kiln', nameEs: 'Horno de fundición', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/smelter-kiln.png', color: '#bd633e' },
  { id: 'cooking-pot', nameEn: 'Cooking Pot', nameEs: 'Olla de cocina', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/cooking-pot.png', color: '#77848b' },
  { id: 'critter-catcher', nameEn: 'Critter Catcher', nameEs: 'Capturador de criaturas', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/critter-catcher.png', estimatedSize: true },
  { id: 'fishing-net', nameEn: 'Fishing Net', nameEs: 'Red de pesca', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/fishing-net.png', estimatedSize: true },
  { id: 'carpenters-table', nameEn: "Carpenter's Table", nameEs: 'Mesa de carpintería', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/carpenters-table.png', color: '#a47a4f' },
  { id: 'electronics-table', nameEn: 'Electronics Table', nameEs: 'Mesa de electrónica', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/electronics-table.png', color: '#687d8e' },
  { id: 'painter-table', nameEn: "Painter's Table", nameEs: 'Mesa del pintor', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/painter-table.png', color: '#b98575' },
  { id: 'salvage-repair-station', nameEn: 'Salvage and Repair Station', nameEs: 'Estación de salvamento y reparación', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/salvage-repair-station.png', color: '#858278' },
  { id: 'upgrade-station', nameEn: 'Upgrade Station', nameEs: 'Estación de mejora', category: 'station', width: 2, height: 1, imageUrl: '/storage-items/upgrade-station.png', color: '#b78e4f' },
  { id: 'table-saw', nameEn: 'Table Saw', nameEs: 'Sierra de mesa', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/table-saw.png', color: '#8a7360' },
  { id: 'railway-forge', nameEn: 'Railway Forge', nameEs: 'Forja ferroviaria', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/railway-forge.png', color: '#9a684b' },
  { id: 'loom', nameEn: 'Loom', nameEs: 'Telar', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/loom.png', color: '#a8835e' },
  { id: 'music-workbench', nameEn: 'Music Workbench', nameEs: 'Banco de trabajo musical', category: 'station', width: 2, height: 1, imageUrl: '/storage-items/music-workbench.png', color: '#765b77' },
  { id: 'egg-incubator', nameEn: 'Egg Incubator', nameEs: 'Incubadora de huevos', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/egg-incubator.png', color: '#82a070' },
  { id: 'boat-workbench', nameEn: 'Boat Workbench', nameEs: 'Banco de botes', category: 'station', width: 2, height: 1, imageUrl: '/storage-items/boat-workbench.png', color: '#a7794d' },
  { id: 'distillery-table', nameEn: 'Distillery Table', nameEs: 'Mesa de destilación', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/distillery-table.png', color: '#8b654b' },
  { id: 'easter-workbench', nameEn: 'Easter Workbench', nameEs: 'Banco de Pascua', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/easter-workbench.png', color: '#95a77e' },
  { id: 'festive-workbench', nameEn: 'Festive Workbench', nameEs: 'Banco festivo', category: 'station', width: 2, height: 1, imageUrl: '/storage-items/festive-workbench.png', color: '#a33d43' },
  { id: 'glass-workbench', nameEn: 'Glass Workbench', nameEs: 'Banco de vidrio', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/glass-workbench.png', color: '#7eb5c1' },
  { id: 'go-kart-workbench', nameEn: 'Go-Kart Workbench', nameEs: 'Banco de karts', category: 'station', width: 2, height: 1, imageUrl: '/storage-items/go-kart-workbench.png', color: '#a76f4f' },
  { id: 'jewelry-workbench', nameEn: 'Jewelry Workbench', nameEs: 'Banco de joyería', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/jewelry-workbench.png', color: '#a48760' },
  { id: 'key-casting-table', nameEn: 'Key Casting Table', nameEs: 'Mesa de fundición de llaves', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/key-casting-table.png', color: '#ac8754' },
  { id: 'livestock-workbench', nameEn: 'Livestock Workbench', nameEs: 'Banco de ganado', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/livestock-workbench.png', color: '#9a7855' },
  { id: 'proficient-jewelry-workbench', nameEn: 'Proficient Jewelry Workbench', nameEs: 'Banco de joyería avanzado', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/proficient-jewelry-workbench.png', color: '#a48760' },
  { id: 'samhain-workbench', nameEn: 'Samhain Workbench', nameEs: 'Banco de Samhain', category: 'station', width: 2, height: 1, imageUrl: '/storage-items/samhain-workbench.png', color: '#66516f' },
  { id: 'valentine-crafting-table', nameEn: 'Valentine Crafting Table', nameEs: 'Mesa de San Valentín', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/valentine-crafting-table.png', color: '#bf646f' },
  { id: 'advanced-automation-table', nameEn: 'Advanced Automation Table', nameEs: 'Mesa de automatización avanzada', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/advanced-automation-table.png', color: '#73898a' },
  { id: 'fishing-workbench', nameEn: 'Fishing Workbench', nameEs: 'Banco de trabajo de pesca', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/fishing-workbench.png', color: '#7ba2a6' },
  { id: 'little-helperling', nameEn: 'Little Helperling', nameEs: 'Pequeño ayudante', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/little-helperling.png', color: '#9daeb0' },
  { id: 'metalcrafters-table', nameEn: "Metalcrafter's Table", nameEs: 'Mesa de metalistería', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/metalcrafters-table.png', color: '#7f898b' },
  { id: 'pouch-workbench', nameEn: 'Pouch Workbench', nameEs: 'Banco de bolsas', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/pouch-workbench.png', color: '#9a7655' },
  { id: 'relucite-smithing-table', nameEn: 'Relucite Smithing Table', nameEs: 'Mesa de forja de relucita', category: 'station', width: 1, height: 1, imageUrl: '/storage-items/relucite-smithing-table.png', color: '#8a93a1' },
  { id: 'bed', nameEn: 'Bed', nameEs: 'Cama', category: 'bed', width: 1, height: 2, imageUrl: '/storage-items/bed.png', color: '#9d6a58' },
  { id: 'caveling-bed', nameEn: 'Caveling Bed', nameEs: 'Cama caveling', category: 'bed', width: 2, height: 1, imageUrl: '/storage-items/caveling-bed.png', color: '#77736d' },
  { id: 'wood-stool', nameEn: 'Wood Stool', nameEs: 'Taburete de madera', category: 'chair', width: 1, height: 1, imageUrl: '/storage-items/wood-stool.png', color: '#9c7046' },
  { id: 'floor-pillow', nameEn: 'Floor Pillow', nameEs: 'Cojín de suelo', category: 'chair', width: 1, height: 1, imageUrl: '/storage-items/floor-pillow.png', color: '#c86f72' },
  { id: 'caveling-chair', nameEn: 'Caveling Chair', nameEs: 'Silla caveling', category: 'chair', width: 1, height: 1, imageUrl: '/storage-items/caveling-chair.png', color: '#807b72' },
  { id: 'caveling-toilet', nameEn: 'Caveling Toilet', nameEs: 'Retrete caveling', category: 'chair', width: 2, height: 1, imageUrl: '/storage-items/caveling-toilet.png', color: '#8b8277' },
  { id: 'caveling-throne', nameEn: 'Caveling Throne', nameEs: 'Trono caveling', category: 'chair', width: 2, height: 1, imageUrl: '/storage-items/caveling-throne.png', color: '#8a7b64' },
  { id: 'driftwood-stool', nameEn: 'Driftwood Stool', nameEs: 'Taburete de madera flotante', category: 'chair', width: 1, height: 1, imageUrl: '/storage-items/driftwood-stool.png', color: '#967454' },
  { id: 'caveling-stool', nameEn: 'Caveling Stool', nameEs: 'Taburete caveling', category: 'chair', width: 1, height: 1, imageUrl: '/storage-items/caveling-stool.png', color: '#807b72' },
  { id: 'temple-throne', nameEn: 'Temple Throne', nameEs: 'Trono del templo', category: 'chair', width: 1, height: 1, imageUrl: '/storage-items/temple-throne.png', color: '#b3965d' },
  { id: 'easter-meadow-stool', nameEn: 'Easter Meadow Stool', nameEs: 'Taburete de pradera de Pascua', category: 'chair', width: 1, height: 1, imageUrl: '/object-sprites/easter-meadow-stool.png', color: '#8eaa76' },
  { id: 'eerie-stool', nameEn: 'Eerie Stool', nameEs: 'Taburete siniestro', category: 'chair', width: 1, height: 1, imageUrl: '/storage-items/eerie-stool.png', color: '#766181' },
  { id: 'festive-stool', nameEn: 'Festive Stool', nameEs: 'Taburete festivo', category: 'chair', width: 1, height: 1, imageUrl: '/storage-items/festive-stool.png', color: '#a73b42' },
  { id: 'electricity-generator', nameEn: 'Electricity Generator', nameEs: 'Generador eléctrico', category: 'mechanism', width: 1, height: 1, imageUrl: '/object-sprites/electricity-generator.png', color: '#c5a354' },
  { id: 'electricity-stick', nameEn: 'Electricity Stick', nameEs: 'Varilla eléctrica', category: 'mechanism', width: 1, height: 1, imageUrl: '/object-sprites/electricity-stick.png', color: '#82a8ac' },
  { id: 'lever', nameEn: 'Lever', nameEs: 'Palanca', category: 'mechanism', width: 1, height: 1, imageUrl: '/object-sprites/lever.png', color: '#908772' },
  { id: 'pressure-plate', nameEn: 'Pressure Plate', nameEs: 'Placa de presión', category: 'mechanism', width: 1, height: 1, imageUrl: '/object-sprites/pressure-plate.png', color: '#7b858b' },
  { id: 'electrical-wire', nameEn: 'Electrical Wire', nameEs: 'Cable eléctrico', category: 'mechanism', width: 1, height: 1, imageUrl: '/object-sprites/electrical-wire.png', color: '#bd9d53' },
  { id: 'logic-circuit', nameEn: 'Logic Circuit', nameEs: 'Circuito lógico', category: 'mechanism', width: 1, height: 1, imageUrl: '', spriteId: 'lootsprite_logicCircuit', color: '#638d8b' },
  { id: 'pulse-circuit', nameEn: 'Pulse Circuit', nameEs: 'Circuito de pulso', category: 'mechanism', width: 1, height: 1, imageUrl: '/object-sprites/pulse-circuit.png', color: '#638d8b' },
  { id: 'delay-circuit', nameEn: 'Delay Circuit', nameEs: 'Circuito de retardo', category: 'mechanism', width: 1, height: 1, imageUrl: '', spriteId: 'lootsprite_delayCircuit', color: '#638d8b' },
  { id: 'cross-circuit', nameEn: 'Cross Circuit', nameEs: 'Circuito cruzado', category: 'mechanism', width: 1, height: 1, imageUrl: '', spriteId: 'lootsprite_crossCircuit', color: '#638d8b' },
  { id: 'crude-drill', nameEn: 'Crude Drill', nameEs: 'Taladro rudimentario', category: 'mechanism', width: 1, height: 1, imageUrl: '/object-sprites/crude-drill.png', color: '#a17959' },
  { id: 'drill', nameEn: 'Drill', nameEs: 'Taladro', category: 'mechanism', width: 1, height: 1, imageUrl: '/object-sprites/drill.png', color: '#8b9094' },
  { id: 'robot-arm', nameEn: 'Robot Arm', nameEs: 'Brazo robótico', category: 'mechanism', width: 1, height: 1, imageUrl: '/object-sprites/robot-arm.png', color: '#91a4a4' },
  { id: 'conveyor-belt', nameEn: 'Conveyor Belt', nameEs: 'Cinta transportadora', category: 'mechanism', width: 1, height: 1, imageUrl: '/object-sprites/conveyor-belt.png', color: '#747a80' },
  { id: 'sprinkler', nameEn: 'Sprinkler', nameEs: 'Aspersor', category: 'mechanism', width: 1, height: 1, imageUrl: '/object-sprites/sprinkler.png', color: '#7198a2' },
  { id: 'materializer', nameEn: 'Materializer', nameEs: 'Materializador', category: 'mechanism', width: 1, height: 1, imageUrl: '/object-sprites/materializer.png', color: '#715d9a' },
  { id: 'dresser', nameEn: 'Dresser', nameEs: 'Cómoda', category: 'other', width: 2, height: 1, imageUrl: '/storage-items/dresser.png', color: '#986d4e' },
  { id: 'eerie-dresser', nameEn: 'Eerie Dresser', nameEs: 'Cómoda siniestra', category: 'other', width: 2, height: 1, imageUrl: '/storage-items/eerie-dresser.png', color: '#6f5a78' },
  { id: 'wash-basin', nameEn: 'Wash Basin', nameEs: 'Lavabo', category: 'other', width: 1, height: 1, imageUrl: '/storage-items/wash-basin.png', color: '#829295' },
  { id: 'water-well', nameEn: 'Water Well', nameEs: 'Pozo de agua', category: 'other', width: 2, height: 2, imageUrl: '/storage-items/water-well.png', color: '#8e8a79' },
  { id: 'mold-well', nameEn: 'Mold Well', nameEs: 'Pozo de moho', category: 'other', width: 2, height: 2, imageUrl: '/storage-items/mold-well.png', color: '#667653' },
  { id: 'sign', nameEn: 'Sign', nameEs: 'Letrero', category: 'other', width: 1, height: 1, imageUrl: '/storage-items/sign.png', color: '#a47a4f' },
  { id: 'arrow-sign', nameEn: 'Arrow Sign', nameEs: 'Letrero con flecha', category: 'other', width: 1, height: 1, imageUrl: '/storage-items/arrow-sign.png', color: '#a47a4f' },
  { id: 'anteverse-portal', nameEn: 'Anteverse Portal', nameEs: 'Portal anteverso', category: 'other', layer: 'light', width: 3, height: 1, imageUrl: '/object-sprites/anteverse-portal.png', color: '#ce61d5', defaultLightRadius: 4 },
  { id: 'portal', nameEn: 'Portal', nameEs: 'Portal', category: 'other', layer: 'light', width: 3, height: 1, imageUrl: '/object-sprites/portal.png', color: '#54c9e3', defaultLightRadius: 4 },

  // Decorative pillars occupy one tile; their native placed art is much taller.
  { id: 'wooden-pillar', nameEn: 'Wooden Pillar', nameEs: 'Pilar de madera', category: 'other', width: 1, height: 1, imageUrl: '/object-sprites/pillar-wooden.png', renderAtNativeScale: true },
  { id: 'broken-stone-pillar', nameEn: 'Broken Stone Pillar', nameEs: 'Pilar de piedra roto', category: 'other', width: 1, height: 1, imageUrl: '/object-sprites/pillar-broken-stone.png', renderAtNativeScale: true },
  { id: 'mold-pillar', nameEn: 'Mold Pillar', nameEs: 'Pilar de moho', category: 'other', width: 1, height: 1, imageUrl: '/object-sprites/pillar-mold.png', renderAtNativeScale: true },
  { id: 'caveling-pillar', nameEn: 'Caveling Pillar', nameEs: 'Pilar caveling', category: 'other', width: 2, height: 1, imageUrl: '/object-sprites/pillar-caveling.png', renderAtNativeScale: true },
  { id: 'temple-pillar', nameEn: 'Temple Pillar', nameEs: 'Pilar del templo', category: 'other', width: 1, height: 1, imageUrl: '/object-sprites/pillar-temple.png', renderAtNativeScale: true },
  { id: 'grimy-stone-pillar', nameEn: 'Grimy Stone Pillar', nameEs: 'Pilar de piedra mugriento', category: 'other', width: 1, height: 1, imageUrl: '/object-sprites/pillar-grimy-stone.png', renderAtNativeScale: true },
  { id: 'easter-pillar', nameEn: 'Easter Pillar', nameEs: 'Pilar de Pascua', category: 'other', width: 1, height: 1, imageUrl: '/object-sprites/pillar-easter.png', renderAtNativeScale: true },

  // Trees, decorative flora and crops. Crop sprites use their mature growth stage.
  { id: 'crop-bomb-pepper', nameEn: 'Bomb Pepper Crop', nameEs: 'Cultivo de pimiento bomba', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/crop-bomb-pepper.png', renderAtNativeScale: true },
  { id: 'crop-golden-bomb-pepper', nameEn: 'Golden Bomb Pepper Crop', nameEs: 'Cultivo de pimiento bomba dorado', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/crop-golden-bomb-pepper.png', renderAtNativeScale: true },
  { id: 'crop-glow-tulip', nameEn: 'Glow Tulip Crop', nameEs: 'Cultivo de tulipán brillante', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/crop-glow-tulip.png', renderAtNativeScale: true },
  { id: 'crop-golden-glow-tulip', nameEn: 'Golden Glow Tulip Crop', nameEs: 'Cultivo de tulipán brillante dorado', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/crop-golden-glow-tulip.png', renderAtNativeScale: true },
  { id: 'crop-heart-berry', nameEn: 'Heart Berry Crop', nameEs: 'Cultivo de baya corazón', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/crop-heart-berry.png', renderAtNativeScale: true },
  { id: 'crop-golden-heart-berry', nameEn: 'Golden Heart Berry Crop', nameEs: 'Cultivo de baya corazón dorada', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/crop-golden-heart-berry.png', renderAtNativeScale: true },
  { id: 'crop-carrock', nameEn: 'Carrock Crop', nameEs: 'Cultivo de carrock', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/crop-carrock.png', renderAtNativeScale: true },
  { id: 'crop-golden-carrock', nameEn: 'Golden Carrock Crop', nameEs: 'Cultivo de carrock dorado', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/crop-golden-carrock.png', renderAtNativeScale: true },
  { id: 'crop-bloat-oat', nameEn: 'Bloat Oat Crop', nameEs: 'Cultivo de avena hinchada', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/crop-bloat-oat.png', renderAtNativeScale: true },
  { id: 'crop-golden-bloat-oat', nameEn: 'Golden Bloat Oat Crop', nameEs: 'Cultivo de avena hinchada dorada', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/crop-golden-bloat-oat.png', renderAtNativeScale: true },
  { id: 'crop-puffungi', nameEn: 'Puffungi Crop', nameEs: 'Cultivo de puffungi', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/crop-puffungi.png', renderAtNativeScale: true },
  { id: 'crop-golden-puffungi', nameEn: 'Golden Puffungi Crop', nameEs: 'Cultivo de puffungi dorado', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/crop-golden-puffungi.png', renderAtNativeScale: true },
  { id: 'crop-pewpaya', nameEn: 'Pewpaya Crop', nameEs: 'Cultivo de pewpaya', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/crop-pewpaya.png', renderAtNativeScale: true },
  { id: 'crop-golden-pewpaya', nameEn: 'Golden Pewpaya Crop', nameEs: 'Cultivo de pewpaya dorada', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/crop-golden-pewpaya.png', renderAtNativeScale: true },
  { id: 'crop-pinegrapple', nameEn: 'Pinegrapple Crop', nameEs: 'Cultivo de piñanábulo', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/crop-pinegrapple.png', renderAtNativeScale: true },
  { id: 'crop-golden-pinegrapple', nameEn: 'Golden Pinegrapple Crop', nameEs: 'Cultivo de piñanábulo dorado', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/crop-golden-pinegrapple.png', renderAtNativeScale: true },
  { id: 'crop-lunacorn', nameEn: 'Lunacorn Crop', nameEs: 'Cultivo de lunacorn', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/crop-lunacorn.png', renderAtNativeScale: true },
  { id: 'crop-golden-lunacorn', nameEn: 'Golden Lunacorn Crop', nameEs: 'Cultivo de lunacorn dorado', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/crop-golden-lunacorn.png', renderAtNativeScale: true },
  { id: 'crop-sunrice', nameEn: 'Sunrice Crop', nameEs: 'Cultivo de sunrice', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/crop-sunrice.png', renderAtNativeScale: true },
  { id: 'crop-golden-sunrice', nameEn: 'Golden Sunrice Crop', nameEs: 'Cultivo de sunrice dorado', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/crop-golden-sunrice.png', renderAtNativeScale: true },
  { id: 'crop-grumpkin', nameEn: 'Grumpkin Crop', nameEs: 'Cultivo de grumpkin', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/crop-grumpkin.png', renderAtNativeScale: true },
  { id: 'crop-golden-grumpkin', nameEn: 'Golden Grumpkin Crop', nameEs: 'Cultivo de grumpkin dorado', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/crop-golden-grumpkin.png', renderAtNativeScale: true },

  // Trees and decorative flora. Sizes follow the Wiki's Dimensions/Placeable data.
  { id: 'meadow-tree', nameEn: 'Meadow Tree', nameEs: 'Árbol de pradera', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-meadow-tree.png', renderAtNativeScale: true },
  { id: 'white-cherry-tree', nameEn: 'White Cherry Tree', nameEs: 'Cerezo blanco', category: 'nature', width: 2, height: 1, imageUrl: '/object-sprites/nature-white-cherry-tree.png', renderAtNativeScale: true },
  { id: 'pink-cherry-tree', nameEn: 'Pink Cherry Tree', nameEs: 'Cerezo rosa', category: 'nature', width: 2, height: 1, imageUrl: '/object-sprites/nature-pink-cherry-tree.png', renderAtNativeScale: true },
  { id: 'decorated-winter-tree', nameEn: 'Decorated Winter Tree', nameEs: 'Árbol invernal decorado', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-decorated-winter-tree.png', renderAtNativeScale: true },
  { id: 'lush-tree', nameEn: 'Lush Tree', nameEs: 'Árbol frondoso', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-lush-tree.png', renderAtNativeScale: true },
  { id: 'paradise-tree', nameEn: 'Paradise Tree', nameEs: 'Árbol del paraíso', category: 'nature', width: 5, height: 2, imageUrl: '/object-sprites/nature-paradise-tree.png', renderAtNativeScale: true },
  { id: 'mold-tree', nameEn: 'Mold Tree', nameEs: 'Árbol de moho', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-mold-tree.png', renderAtNativeScale: true },
  { id: 'kelp-tree', nameEn: 'Kelp Tree', nameEs: 'Árbol de kelp', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-kelp-tree.png', renderAtNativeScale: true },
  { id: 'plume-tree', nameEn: 'Plume Tree', nameEs: 'Árbol de penacho', category: 'nature', width: 2, height: 1, imageUrl: '/object-sprites/nature-plume-tree.png', renderAtNativeScale: true },
  { id: 'gilded-aloe', nameEn: 'Gilded Aloe', nameEs: 'Aloe dorada', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-gilded-aloe.png', renderAtNativeScale: true },
  { id: 'large-gilded-aloe', nameEn: 'Large Gilded Aloe', nameEs: 'Aloe dorada grande', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-large-gilded-aloe.png', renderAtNativeScale: true },
  { id: 'lucent-oak', nameEn: 'Lucent Oak', nameEs: 'Roble lúcido', category: 'nature', width: 2, height: 1, imageUrl: '/object-sprites/nature-lucent-oak.png', renderAtNativeScale: true },
  { id: 'sulfur-tree', nameEn: 'Sulfur Tree', nameEs: 'Árbol de azufre', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-sulfur-tree.png', renderAtNativeScale: true },
  { id: 'small-purple-feather-tree', nameEn: 'Small Purple Feather Tree', nameEs: 'Árbol pluma morado pequeño', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-small-purple-feather-tree.png', renderAtNativeScale: true },
  { id: 'purple-feather-tree', nameEn: 'Purple Feather Tree', nameEs: 'Árbol pluma morado', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-purple-feather-tree.png', renderAtNativeScale: true },
  { id: 'small-cyan-feather-tree', nameEn: 'Small Cyan Feather Tree', nameEs: 'Árbol pluma cian pequeño', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-small-cyan-feather-tree.png', renderAtNativeScale: true },
  { id: 'cyan-feather-tree', nameEn: 'Cyan Feather Tree', nameEs: 'Árbol pluma cian', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-cyan-feather-tree.png', renderAtNativeScale: true },
  { id: 'dull-tree', nameEn: 'Dull Tree', nameEs: 'Árbol opaco', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-dull-tree.png', renderAtNativeScale: true },
  { id: 'small-pine-tree', nameEn: 'Small Pine Tree', nameEs: 'Pino pequeño', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-small-pine-tree.png', renderAtNativeScale: true },
  { id: 'tall-pine-tree', nameEn: 'Tall Pine Tree', nameEs: 'Pino alto', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-tall-pine-tree.png', renderAtNativeScale: true },
  { id: 'evergreen-shrub', nameEn: 'Evergreen Shrub', nameEs: 'Arbusto perenne', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-evergreen-shrub.png', renderAtNativeScale: true },

  { id: 'meadow-bush', nameEn: 'Meadow Bush', nameEs: 'Arbusto de pradera', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-meadow-bush.png', renderAtNativeScale: true },
  { id: 'tall-meadow-grass', nameEn: 'Tall Meadow Grass', nameEs: 'Hierba alta de pradera', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-tall-meadow-grass.png', renderAtNativeScale: true },
  { id: 'bush', nameEn: 'Bush', nameEs: 'Arbusto', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-bush.png', renderAtNativeScale: true },
  { id: 'tall-grass', nameEn: 'Tall Grass', nameEs: 'Hierba alta', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-tall-grass.png', renderAtNativeScale: true },
  { id: 'land-algae', nameEn: 'Land Algae', nameEs: 'Algas terrestres', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-land-algae.png', renderAtNativeScale: true },
  { id: 'tall-land-algae', nameEn: 'Tall Land Algae', nameEs: 'Algas terrestres altas', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-tall-land-algae.png', renderAtNativeScale: true },
  { id: 'desert-shrub', nameEn: 'Desert Shrub', nameEs: 'Arbusto del desierto', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-desert-shrub.png', renderAtNativeScale: true },
  { id: 'water-reed', nameEn: 'Water Reed', nameEs: 'Carrizo acuático', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-water-reed.png', renderAtNativeScale: true },
  { id: 'crystal-grass', nameEn: 'Crystal Grass', nameEs: 'Hierba cristalina', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-crystal-grass.png', renderAtNativeScale: true },
  { id: 'tall-crystal-grass', nameEn: 'Tall Crystal Grass', nameEs: 'Hierba cristalina alta', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-tall-crystal-grass.png', renderAtNativeScale: true },
  { id: 'barnacle-grass', nameEn: 'Barnacle Grass', nameEs: 'Hierba de percebe', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-barnacle-grass.png', renderAtNativeScale: true },
  { id: 'tall-barnacle-grass', nameEn: 'Tall Barnacle Grass', nameEs: 'Hierba alta de percebe', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-tall-barnacle-grass.png', renderAtNativeScale: true },
  { id: 'fern', nameEn: 'Fern', nameEs: 'Helecho', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-fern.png', renderAtNativeScale: true },
  { id: 'azeos-lily', nameEn: 'Azeos Lily', nameEs: 'Lirio de Azeos', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-azeos-lily.png', renderAtNativeScale: true },
  { id: 'glow-tulip', nameEn: 'Glow Tulip', nameEs: 'Tulipán brillante', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-glow-tulip.png', renderAtNativeScale: true },
  { id: 'golden-glow-tulip', nameEn: 'Golden Glow Tulip', nameEs: 'Tulipán brillante dorado', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-golden-glow-tulip.png', renderAtNativeScale: true },
  { id: 'sun-kelp', nameEn: 'Sun Kelp', nameEs: 'Kelp solar', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-sun-kelp.png', renderAtNativeScale: true },
  { id: 'flower-vessel', nameEn: 'Flower Vessel', nameEs: 'Jarrón de flores', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-flower-vessel.png', renderAtNativeScale: true },
  { id: 'desert-flower-vessel', nameEn: 'Desert Flower Vessel', nameEs: 'Jarrón de flores del desierto', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-desert-flower-vessel.png', renderAtNativeScale: true },
  { id: 'large-desert-flower-vessel', nameEn: 'Large Desert Flower Vessel', nameEs: 'Jarrón grande de flores del desierto', category: 'nature', width: 2, height: 2, imageUrl: '/object-sprites/nature-large-desert-flower-vessel.png', renderAtNativeScale: true },
  { id: 'oasis-flower-vessel', nameEn: 'Oasis Flower Vessel', nameEs: 'Jarrón de flores del oasis', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-oasis-flower-vessel.png', renderAtNativeScale: true },
  { id: 'large-oasis-flower-vessel', nameEn: 'Large Oasis Flower Vessel', nameEs: 'Jarrón grande de flores del oasis', category: 'nature', width: 2, height: 2, imageUrl: '/object-sprites/nature-large-oasis-flower-vessel.png', renderAtNativeScale: true },
  { id: 'easter-egg-flowerpot', nameEn: 'Easter Egg Flowerpot', nameEs: 'Maceta de huevo de Pascua', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-easter-egg-flowerpot.png', renderAtNativeScale: true },
  { id: 'potted-meadow-tree', nameEn: 'Potted Meadow Tree', nameEs: 'Árbol de pradera en maceta', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-potted-meadow-tree.png', renderAtNativeScale: true },
  { id: 'potted-tree-red-envelopes', nameEn: 'Potted Tree with Red Envelopes', nameEs: 'Árbol en maceta con sobres rojos', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-potted-tree-red-envelopes.png', renderAtNativeScale: true },
  { id: 'potted-bloom-tree', nameEn: 'Potted Bloom Tree', nameEs: 'Árbol floreciente en maceta', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-potted-bloom-tree.png', renderAtNativeScale: true },
  { id: 'potted-lush-tree', nameEn: 'Potted Lush Tree', nameEs: 'Árbol frondoso en maceta', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-potted-lush-tree.png', renderAtNativeScale: true },
  { id: 'potted-abyss-tree', nameEn: 'Potted Abyss Tree', nameEs: 'Árbol del Abismo en maceta', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-potted-abyss-tree.png', renderAtNativeScale: true },
  { id: 'potted-moonbell-tree', nameEn: 'Potted Moonbell Tree', nameEs: 'Árbol campanilla lunar en maceta', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-potted-moonbell-tree.png', renderAtNativeScale: true },
  { id: 'potted-cherry-tree', nameEn: 'Potted Cherry Tree', nameEs: 'Cerezo en maceta', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-potted-cherry-tree.png', renderAtNativeScale: true },
  { id: 'potted-mold-pompom', nameEn: 'Potted Mold Pompom', nameEs: 'Pompon de moho en maceta', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-potted-mold-pompom.png', renderAtNativeScale: true },
  { id: 'potted-land-algae', nameEn: 'Potted Land Algae', nameEs: 'Algas terrestres en maceta', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-potted-land-algae.png', renderAtNativeScale: true },
  { id: 'potted-plume-tree', nameEn: 'Potted Plume Tree', nameEs: 'Árbol de penacho en maceta', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-potted-plume-tree.png', renderAtNativeScale: true },
  { id: 'potted-magma-tulip', nameEn: 'Potted Magma Tulip', nameEs: 'Tulipán de magma en maceta', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-potted-magma-tulip.png', renderAtNativeScale: true },
  { id: 'potted-lucent-oak', nameEn: 'Potted Lucent Oak', nameEs: 'Roble lúcido en maceta', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-potted-lucent-oak-icon.png', placementImageUrl: '/object-sprites/nature-potted-lucent-oak.png', renderAtNativeScale: true },
  { id: 'potted-alien-flower', nameEn: 'Potted Alien Flower', nameEs: 'Flor alienígena en maceta', category: 'nature', width: 1, height: 1, imageUrl: '/object-sprites/nature-potted-alien-flower-icon.png', placementImageUrl: '/object-sprites/nature-potted-alien-flower.png', renderAtNativeScale: true },
  ...([
    ['bomb-pepper', 'Bomb Pepper', 'Pimiento bomba'],
    ['golden-bomb-pepper', 'Golden Bomb Pepper', 'Pimiento bomba dorado'],
    ['glow-tulip', 'Glow Tulip', 'Tulipán brillante'],
    ['golden-glow-tulip', 'Golden Glow Tulip', 'Tulipán brillante dorado'],
    ['heart-berry', 'Heart Berry', 'Baya corazón'],
    ['golden-heart-berry', 'Golden Heart Berry', 'Baya corazón dorada'],
    ['carrock', 'Carrock', 'Carrock'],
    ['golden-carrock', 'Golden Carrock', 'Carrock dorado'],
    ['bloat-oat', 'Bloat Oat', 'Avena hinchada'],
    ['golden-bloat-oat', 'Golden Bloat Oat', 'Avena hinchada dorada'],
    ['puffungi', 'Puffungi', 'Puffungi'],
    ['golden-puffungi', 'Golden Puffungi', 'Puffungi dorado'],
    ['pewpaya', 'Pewpaya', 'Pewpaya'],
    ['golden-pewpaya', 'Golden Pewpaya', 'Pewpaya dorada'],
    ['pinegrapple', 'Pinegrapple', 'Piñanábulo'],
    ['golden-pinegrapple', 'Golden Pinegrapple', 'Piñanábulo dorado'],
    ['lunacorn', 'Lunacorn', 'Lunacorn'],
    ['golden-lunacorn', 'Golden Lunacorn', 'Lunacorn dorado'],
    ['sunrice', 'Sunrice', 'Sunrice'],
    ['golden-sunrice', 'Golden Sunrice', 'Sunrice dorado'],
    ['grumpkin', 'Grumpkin', 'Grumpkin'],
    ['golden-grumpkin', 'Golden Grumpkin', 'Grumpkin dorado'],
  ] as const).map(([cropId, cropNameEn, cropNameEs]) => {
    const imageUrl = `/object-sprites/potted-crop-${cropId}.png`;
    return {
      id: `potted-crop-${cropId}`,
      nameEn: `Decorative Pot: ${cropNameEn}`,
      nameEs: `Maceta decorativa: ${cropNameEs}`,
      category: 'nature' as const,
      width: 1,
      height: 1,
      imageUrl,
      placementImageUrl: imageUrl,
      renderAtNativeScale: true,
    };
  }),
];

export const FUNCTIONAL_ITEMS = functionalItemDefinitions.map(withWikiPlacedSprite).map(withPublicAssetUrls);

export const STORAGE_ITEM_BY_ID = new Map([...STORAGE_ITEMS, ...FUNCTIONAL_ITEMS, ...STRUCTURE_ITEMS, CORE_SPRITE_ITEM].map(item => [item.id, item]));

export function migrateStructurePlacementsToColors(
  cells: Record<string, string>,
  placements: import('../types/blueprint').StorageItemPlacement[],
  existingFloorTiles: Record<string, string> = {},
): { cells: Record<string, string>; floorTiles: Record<string, string>; storagePlacements: import('../types/blueprint').StorageItemPlacement[] } {
  const migratedCells = { ...cells };
  const migratedFloorTiles = { ...existingFloorTiles };
  const remainingPlacements: import('../types/blueprint').StorageItemPlacement[] = [];

  // Rugs are decorative objects placed over a base floor, not base-floor tiles.
  for (const [key, itemId] of Object.entries(migratedFloorTiles)) {
    const item = STORAGE_ITEM_BY_ID.get(itemId);
    if (item?.layer !== 'object') continue;
    const [x, y] = key.split(',').map(Number);
    remainingPlacements.push({ id: `migrated_${itemId}_${x}_${y}`, itemId, x, y, width: item.width, height: item.height, layer: 'object' });
    delete migratedFloorTiles[key];
  }

  // Convert the former generic door marker into a wood door placement so existing plans keep their layout.
  for (const [key, colorId] of Object.entries(migratedCells)) {
    const legacyDoorColorId = colorId.startsWith('color-') ? colorId.slice(6) : colorId;
    if (!['door-horizontal', 'door-vertical', 'doorway', 'door'].includes(legacyDoorColorId)) continue;
    const [x, y] = key.split(',').map(Number);
    const rotation = legacyDoorColorId === 'door-vertical' ? 90 : 0;
    remainingPlacements.push({ id: `migrated_wood-door_${x}_${y}`, itemId: 'wood-door', x, y, width: 1, height: 1, rotation, layer: 'wall' });
    delete migratedCells[key];
  }

  // Earlier versions represented floors and terrain ground as colored cells.
  for (const [key, colorId] of Object.entries(migratedCells)) {
    const legacyId = colorId.startsWith('color-') ? colorId.slice(6) : colorId;
    const floorId = legacyId.startsWith('block-') && legacyId.endsWith('-ground')
      ? legacyId
      : ['wood-floor', 'stone-floor', 'paintable-floor', 'scarlet-floor', 'lit-floor', 'coral-floor', 'galaxite-floor', 'glass-floor', 'woven-straw-floor', 'gleam-wood-floor', 'grimy-stone-floor', 'eerie-floor', 'rug', 'woven-mat', 'heart-shaped-rug', 'temple-decor-rug', 'large-temple-decor-rug', 'larvaskin-rug', 'hive-larvaskin-rug', 'loose-flooring', 'rose-petal-flooring', 'daisy-flooring'].includes(legacyId)
        ? legacyId
        : null;
    if (floorId) {
      const floorItem = STORAGE_ITEM_BY_ID.get(floorId);
      if (floorItem?.layer === 'object') {
        const [x, y] = key.split(',').map(Number);
        remainingPlacements.push({ id: `migrated_${floorId}_${x}_${y}`, itemId: floorId, x, y, width: floorItem.width, height: floorItem.height, layer: 'object' });
      } else migratedFloorTiles[key] = floorId;
      delete migratedCells[key];
    }
  }

  for (const placement of placements) {
    const item = STORAGE_ITEM_BY_ID.get(placement.itemId);
    if (item?.category === 'floor') {
      for (let y = placement.y; y < placement.y + placement.height; y++) {
        for (let x = placement.x; x < placement.x + placement.width; x++) migratedFloorTiles[`${x},${y}`] = placement.itemId;
      }
      continue;
    }
    if (!item || item.category === 'door' || !['wall', 'bridge', 'fence', 'rail', 'gate'].includes(item.category)) {
      remainingPlacements.push(item?.layer === 'object' ? { ...placement, layer: 'object' } : placement);
      continue;
    }

    const colorId = item.category === 'gate'
      ? (placement.rotation === 90 || placement.rotation === 270) ? 'door-vertical' : 'door-horizontal'
      : `color-${item.id}`;
    for (let y = placement.y; y < placement.y + placement.height; y++) {
      for (let x = placement.x; x < placement.x + placement.width; x++) {
        migratedCells[`${x},${y}`] = colorId;
      }
    }
  }

  return { cells: migratedCells, floorTiles: migratedFloorTiles, storagePlacements: remainingPlacements };
}
