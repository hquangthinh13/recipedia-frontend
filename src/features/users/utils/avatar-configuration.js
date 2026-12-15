import {
  AVATAR_CATEGORIES,
  AVATAR_PALETTES,
  DEFAULT_AVATAR_OPTIONS,
} from '../constants/avatar-options.js';

const MICAH = 'https://api.dicebear.com/9.x/micah/svg';
const OPTION_KEYS = Object.keys(DEFAULT_AVATAR_OPTIONS);
const ACCESSORIES = ['facialHair', 'glasses'];

function micahParams(source) {
  try {
    const url = new URL(source);
    if (url.origin === 'https://api.dicebear.com' && url.pathname === '/9.x/micah/svg') {
      return url.searchParams;
    }
  } catch {
    // An unsupported or missing source uses the studio defaults when edited.
  }
  return null;
}

export function readAvatarOptions(source) {
  const params = micahParams(source);
  if (!params) return { ...DEFAULT_AVATAR_OPTIONS };

  return Object.fromEntries(OPTION_KEYS.map((key) => {
    if (ACCESSORIES.includes(key) && params.get(key + 'Probability') === '0') return [key, 'none'];
    const value = params.get(key);
    return [key, key in AVATAR_PALETTES ? value?.toLowerCase() ?? null : value];
  }));
}

export function createAvatarUrl(options, source) {
  const savedParams = micahParams(source);
  const url = new URL(MICAH);
  const params = url.searchParams;
  const baseline = readAvatarOptions(source);
  if (savedParams) {
    for (const [key, value] of savedParams) params.append(key, value);
  } else {
    params.set('randomizeIds', 'false');
    params.set('flip', 'true');
  }
  if (!params.has('seed')) params.set('seed', 'recipedia');

  for (const key of OPTION_KEYS) {
    const value = options[key];
    if (savedParams && value === baseline[key]) continue;
    if (ACCESSORIES.includes(key)) {
      if (value === 'none') {
        params.delete(key);
        params.set(key + 'Probability', '0');
        continue;
      }
      if (value) params.set(key + 'Probability', '100');
    }
    if (value) params.set(key, value);
    else params.delete(key);
  }

  if (options.hair && options.hair !== baseline.hair && params.has('hairProbability')) {
    params.set('hairProbability', '100');
  }
  return url.toString();
}

export function hasAvatarChanges(options, baseline) {
  return OPTION_KEYS.some((key) => options[key] !== baseline[key]);
}

export function randomizeAvatar(random = Math.random) {
  const options = {};
  for (const { key, options: choices } of AVATAR_CATEGORIES) {
    if (choices) options[key] = choices[Math.floor(random() * choices.length)].id;
  }
  for (const [key, { values }] of Object.entries(AVATAR_PALETTES)) {
    options[key] = values[Math.floor(random() * values.length)];
  }
  return options;
}


export function createAvatarThumbnailUrl(options, source) {
  const url = new URL(createAvatarUrl(options, source));
  url.searchParams.delete('backgroundColor');
  return url.toString();
}
