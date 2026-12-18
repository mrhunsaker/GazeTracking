import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const MANIFEST_PATH = path.join(HERE, 'trial_manifest.json');
const OUTPUT_DIR = path.join(HERE, 'experiment-shapes');
const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));

const COLOR_HEX = {
  white: '#FFFFFF',
  'red-light': '#F28B82',
  'red-dark': '#B71C1C',
  'orange-light': '#FFB74D',
  'orange-dark': '#E65100',
  'yellow-light': '#FFF176',
  'yellow-dark': '#F9A825',
  'green-light': '#81C784',
  'green-dark': '#1B5E20',
  'blue-light': '#64B5F6',
  'blue-dark': '#0D47A1',
  'purple-light': '#BA68C8',
  'purple-dark': '#4A148C',
};

const POLYGON_SIDES = {
  triangle: 3,
  pentagon: 5,
  hexagon: 6,
  heptagon: 7,
  octagon: 8,
  nonagon: 9,
  decagon: 10,
  hendecagon: 11,
  dodecagon: 12,
};

function validateToken(value, label) {
  if (typeof value !== 'string' || !/^[a-z0-9-]+$/.test(value)) {
    throw new Error(`Invalid ${label} token in trial manifest: ${value}`);
  }
  return value;
}

function makeShape(shape, width, height, fill) {
  const common = `fill="${fill}" stroke="#202020" stroke-width="3" stroke-linejoin="round"`;
  if (shape === 'ellipse' || shape === 'circle') {
    return `<ellipse cx="0" cy="0" rx="${(width / 2).toFixed(2)}" ry="${(height / 2).toFixed(2)}" ${common}/>`;
  }
  if (shape === 'square' || shape === 'rectangle') {
    return `<rect x="${(-width / 2).toFixed(2)}" y="${(-height / 2).toFixed(2)}" width="${width.toFixed(2)}" height="${height.toFixed(2)}" ${common}/>`;
  }
  const sides = POLYGON_SIDES[shape];
  if (!sides) throw new Error(`Unsupported stimulus shape: ${shape}`);
  const points = Array.from({ length: sides }, (_, index) => {
    const angle = -Math.PI / 2 + (2 * Math.PI * index) / sides;
    const x = (Math.cos(angle) * width / 2).toFixed(2);
    const y = (Math.sin(angle) * height / 2).toFixed(2);
    return `${x},${y}`;
  }).join(' ');
  return `<polygon points="${points}" ${common}/>`;
}

function renderSvg(shape, ratio, colorName) {
  const aspectRatio = Number(ratio);
  if (!Number.isFinite(aspectRatio) || aspectRatio <= 0) {
    throw new Error(`Invalid aspect ratio: ${ratio}`);
  }
  const fill = COLOR_HEX[colorName];
  if (!fill) throw new Error(`Unsupported stimulus color: ${colorName}`);

  // Preserve approximate area while changing the horizontal:vertical ratio.
  const width = 120 * Math.sqrt(aspectRatio);
  const height = 120 / Math.sqrt(aspectRatio);
  const geometry = makeShape(shape, width, height, fill);

  return [
    '<svg xmlns="http://www.w3.org/2000/svg" width="280" height="280" viewBox="0 0 280 280">',
    '<title>' + shape + ' ' + ratio + ' ' + colorName + '</title>',
    '<g transform="translate(140 140)">',
    geometry,
    '</g>',
    '</svg>',
    '',
  ].join('\n');
}

const targetRatio = manifest.constraints?.targetRatio ?? '1.00';
const foilRatios = Object.values(manifest.difficultyLevels ?? {}).flat();
const ratios = [...new Set([targetRatio, ...foilRatios])];

if (!Array.isArray(manifest.shapes) || manifest.shapes.length === 0) {
  throw new Error('Manifest must define at least one shape.');
}
if (!Array.isArray(manifest.colors) || manifest.colors.length === 0) {
  throw new Error('Manifest must define at least one color.');
}
if (ratios.length < 2) {
  throw new Error('Manifest must define a target ratio and at least one foil ratio.');
}

fs.mkdirSync(OUTPUT_DIR, { recursive: true });
let generated = 0;
for (const rawShape of manifest.shapes) {
  const shape = validateToken(rawShape, 'shape');
  for (const rawColor of manifest.colors) {
    const color = validateToken(rawColor, 'color');
    for (const ratio of ratios) {
      const ratioToken = String(ratio);
      if (!/^\d+(\.\d+)?$/.test(ratioToken)) {
        throw new Error(`Invalid ratio token in trial manifest: ${ratioToken}`);
      }
      const filename = `${shape}-${ratioToken}-${color}.svg`;
      fs.writeFileSync(path.join(OUTPUT_DIR, filename), renderSvg(shape, ratioToken, color), 'utf8');
      generated += 1;
    }
  }
}

console.log(`Generated ${generated} SVG stimuli in ${path.relative(HERE, OUTPUT_DIR)}.`);
