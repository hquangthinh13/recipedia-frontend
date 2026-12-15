import assert from 'node:assert/strict';
import test from 'node:test';
import {
  AVATAR_CATEGORIES, AVATAR_PALETTES, DEFAULT_AVATAR_OPTIONS,
} from '../src/features/users/constants/avatar-options.js';
import {
  createAvatarUrl, hasAvatarChanges, randomizeAvatar, readAvatarOptions,
} from '../src/features/users/utils/avatar-configuration.js';

test('Micah options round-trip through the existing avatar URL format', () => {
  const options = { ...DEFAULT_AVATAR_OPTIONS, hair: 'pixie', glasses: 'round' };
  const url = new URL(createAvatarUrl(options));
  assert.equal(url.origin + url.pathname, 'https://api.dicebear.com/9.x/micah/svg');
  assert.equal(url.searchParams.get('flip'), 'true');
  assert.equal(url.searchParams.get('glassesProbability'), '100');
  assert.equal(url.searchParams.get('facialHairProbability'), '0');
  assert.deepEqual(readAvatarOptions(url.href), options);
});

test('editing a saved Micah URL retains its seed and unsupported parameters', () => {
  const source = 'https://api.dicebear.com/9.x/micah/svg?seed=Chef&eyeshadow=legacy&glassesProbability=0&baseColor=FFE6CC';
  const saved = readAvatarOptions(source);
  const changed = { ...saved, nose: 'tound' };
  const params = new URL(createAvatarUrl(changed, source)).searchParams;

  assert.equal(saved.baseColor, 'ffe6cc');
  assert.equal(saved.glasses, 'none');
  assert.equal(params.get('seed'), 'Chef');
  assert.equal(params.get('eyeshadow'), 'legacy');
  assert.equal(params.get('nose'), 'tound');
  assert.equal(params.has('hair'), false);
  assert.equal(hasAvatarChanges(changed, saved), true);
  assert.equal(hasAvatarChanges(readAvatarOptions(source), saved), false);
});

test('randomization stays within the available options and palettes', () => {
  for (const fraction of [0, 0.33, 0.67, 0.999]) {
    const options = randomizeAvatar(() => fraction);
    for (const category of AVATAR_CATEGORIES) {
      if (category.options) assert.ok(category.options.some(({ id }) => id === options[category.key]));
    }
    for (const [key, palette] of Object.entries(AVATAR_PALETTES)) {
      assert.ok(palette.values.includes(options[key]));
    }
  }
});
