import test from 'node:test';
import assert from 'node:assert/strict';
import { recipeCoverError } from '../src/features/recipes/utils/recipe-cover.js';
import { formatDate } from '../src/lib/format-date.js';

test('recipe cover validation preserves the supported types and inclusive size limit', () => {
  const max = 10 * 1024 * 1024;
  assert.equal(recipeCoverError({ name: 'cover.PNG', type: 'image/png', size: max }), undefined);
  assert.match(recipeCoverError({ name: 'cover.png', type: 'image/png', size: max + 1 }), /10MB/);
  assert.match(recipeCoverError({ name: 'cover.png', type: 'text/html', size: 1 }), /valid image/);
  assert.match(recipeCoverError({ name: 'cover.php', type: 'image/png', size: 1 }), /valid image/);
});

test('a timestamp less than a minute old never displays zero minutes ago', () => {
  assert.equal(formatDate(Date.now() - 45_000), 'just now');
  assert.equal(formatDate(Date.now() - 90_000), '1 minute ago');
});
