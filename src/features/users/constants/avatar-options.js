const hairOptions = [
  { id: 'dannyPhantom', label: 'Danny Phantom' },
  { id: 'dougFunny', label: 'Doug' },
  { id: 'fonze', label: 'Fonze' },
  { id: 'full', label: 'Full' },
  { id: 'mrClean', label: 'Mr. Clean' },
  { id: 'mrT', label: 'Mr. T' },
  { id: 'pixie', label: 'Pixie' },
  { id: 'turban', label: 'Turban' },
];

const eyesOptions = [
  { id: 'eyes', label: 'Default' },
  { id: 'eyesShadow', label: 'Shadow' },
  { id: 'round', label: 'Round' },
  { id: 'smiling', label: 'Smiling' },
  { id: 'smilingShadow', label: 'Smiling Shadow' },
];

const eyebrowsOptions = [
  { id: 'down', label: 'Down' },
  { id: 'eyelashesDown', label: 'Eyelashes Down' },
  { id: 'eyelashesUp', label: 'Eyelashes Up' },
  { id: 'up', label: 'Up' },
];

const facialHairOptions = [
  { id: 'none', label: 'None' },
  { id: 'beard', label: 'Beard' },
  { id: 'scruff', label: 'Scruff' },
];

const glassesOptions = [
  { id: 'none', label: 'None' },

  { id: 'round', label: 'Round' },
  { id: 'square', label: 'Square' },
];

const noseOptions = [
  { id: 'curve', label: 'Curve' },
  { id: 'pointed', label: 'Pointed' },
  { id: 'tound', label: 'Round' },
];

const mouthOptions = [
  { id: 'frown', label: 'Frown' },
  { id: 'laughing', label: 'Laughing' },
  { id: 'nervous', label: 'Nervous' },
  { id: 'pucker', label: 'Pucker' },
  { id: 'sad', label: 'Sad' },
  { id: 'smile', label: 'Smile' },
  { id: 'smirk', label: 'Smirk' },
  { id: 'surprised', label: 'Surprised' },
];

const shirtOptions = [
  { id: 'crew', label: 'Crew' },
  { id: 'collared', label: 'Collared' },
  { id: 'open', label: 'Open' },
];

const sharedColors = ['000000', '6bd9e9', '9287ff', '77311d', 'b35340', 'ac6651', 'd2eff3', 'e0ddff', 'f4d150', 'f9c9b6', 'fc909f', 'feb47b', 'ff7e5f', 'ffeba4', 'ffedef', 'ffffff'];

export const AVATAR_COLOR_NAMES = {
  '000000': 'Black',
  '6bd9e9': 'Aqua',
  '9287ff': 'Periwinkle',
  '77311d': 'Dark chestnut',
  'b35340': 'Auburn',
  'ac6651': 'Warm brown',
  'd2eff3': 'Ice blue',
  'e0ddff': 'Lilac',
  'f4d150': 'Gold',
  'f9c9b6': 'Soft peach',
  'fc909f': 'Rose',
  'feb47b': 'Apricot',
  'ff7e5f': 'Coral',
  'ffeba4': 'Cream',
  'ffedef': 'Blush',
  'ffffff': 'White',
  'ffcccc': 'Light pink',
  'ffe6cc': 'Pale peach',
  'e0ac69': 'Warm tan',
  'c68642': 'Golden brown',
  '8d5524': 'Deep brown',
  'b4b4b4': 'Gray',
  '80c878': 'Green',
  '96d2ff': 'Sky blue',
  'b6e3f4': 'Powder blue',
  'c0aede': 'Lavender',
  'd1d4f9': 'Soft periwinkle',
  'ffd5dc': 'Pink',
  'ffdfbf': 'Light apricot',
};

export const AVATAR_PALETTES = {
  hairColor: { label: 'Hair color', values: sharedColors },
  eyeShadowColor: { label: 'Eye shadow', values: ['d2eff3', 'e0ddff', 'ffeba4', 'ffedef', 'ffffff'] },
  eyebrowsColor: { label: 'Brow color', values: ['000000', '6bd9e9', '9287ff', '77311d', 'ac6651', 'd2eff3', 'e0ddff', 'f4d150', 'f9c9b6', 'fc909f', 'ffeba4', 'ffedef', 'ffffff'] },
  facialHairColor: { label: 'Facial hair color', values: sharedColors },
  glassesColor: { label: 'Glasses color', values: sharedColors },
  shirtColor: { label: 'Shirt color', values: sharedColors },
  baseColor: { label: 'Skin tone', values: ['ffcccc', 'ffe6cc', 'f9c9b6', 'e0ac69', 'c68642', 'ac6651', '8d5524', '77311d', 'b4b4b4', '80c878', '96d2ff'] },
  backgroundColor: { label: 'Background color', values: ['b6e3f4', 'c0aede', 'd1d4f9', 'ffd5dc', 'ffdfbf', 'feb47b'] },
};

export const AVATAR_CATEGORIES = [
  { key: 'hair', label: 'Hair', heading: 'Hairstyle', icon: 'Scissors', options: hairOptions, colors: ['hairColor'] },
  { key: 'eyes', label: 'Eyes', heading: 'Eye shape', icon: 'Eye', options: eyesOptions, colors: ['eyeShadowColor'] },
  { key: 'eyebrows', label: 'Eyebrows', heading: 'Eyebrow shape', icon: 'Brush', options: eyebrowsOptions, colors: ['eyebrowsColor'] },
  { key: 'facialHair', label: 'Facial Hair', heading: 'Facial hair style', icon: 'Wand', options: facialHairOptions, colors: ['facialHairColor'] },
  { key: 'glasses', label: 'Glasses', heading: 'Frame shape', icon: 'Glasses', options: glassesOptions, colors: ['glassesColor'] },
  { key: 'nose', label: 'Nose', heading: 'Nose shape', icon: 'Smile', options: noseOptions, colors: [] },
  { key: 'mouth', label: 'Mouth', heading: 'Expression', icon: 'Laugh', options: mouthOptions, colors: [] },
  { key: 'shirt', label: 'Shirt', heading: 'Shirt style', icon: 'Shirt', options: shirtOptions, colors: ['shirtColor'] },
  { key: 'colors', label: 'Colors', heading: 'Colors', icon: 'Palette', colors: ['baseColor', 'backgroundColor'] },
];

export const DEFAULT_AVATAR_OPTIONS = {
  baseColor: 'f9c9b6',
  backgroundColor: 'ffd5dc',
  hair: 'dannyPhantom',
  hairColor: '000000',
  eyes: 'eyes',
  eyeShadowColor: 'ffffff',
  eyebrows: 'up',
  eyebrowsColor: '000000',
  facialHair: 'none',
  facialHairColor: '000000',
  glasses: 'none',
  glassesColor: '000000',
  nose: 'curve',
  mouth: 'smile',
  shirt: 'crew',
  shirtColor: 'ffffff',
};
