import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { createServer as createViteServer } from 'vite';

test('recipe and session HTTP contracts', { timeout: 15000 }, async (t) => {
  const storage = new Map([['token', 'test-session']]);
  const previousStorage = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: {
      getItem: (key) => storage.get(key) ?? null,
      removeItem: (key) => storage.delete(key),
    },
  });
  t.after(() => {
    if (previousStorage) Object.defineProperty(globalThis, 'localStorage', previousStorage);
    else delete globalThis.localStorage;
  });

  const requests = [];
  let rejectSession;
  let releaseSuggestions;
  const server = createServer(async (request, response) => {
    const chunks = [];
    for await (const chunk of request) chunks.push(chunk);
    const [path, search] = request.url.split('?');
    const type = request.headers['content-type'];
    const form = type?.startsWith('multipart/form-data')
      ? await new Response(Buffer.concat(chunks), { headers: { 'Content-Type': type } }).formData()
      : null;
    requests.push({
      path,
      search,
      authorization: request.headers.authorization,
      method: request.method,
      form,
    });
    response.setHeader('Content-Type', 'application/json');
    if (path === '/auth/expired') {
      rejectSession = () => response.writeHead(401).end('{}');
    } else if (path === '/recipes/suggest') {
      releaseSuggestions = () => response.end('{"suggestions":[]}');
    } else if (path === '/auth/me') {
      if (request.headers.authorization === 'Bearer renewed') response.end('{"id":"chef"}');
      else response.writeHead(401).end('{}');
    } else if (path.endsWith('/comments')) {
      response.end('{"data":[{"_id":"comment"}],"totalCount":8}');
    } else if (path.endsWith('/remixes')) {
      response.end('{"recipes":[{"_id":"remix"}],"totalPages":4}');
    } else {
      response.end('{"recipe":{"_id":"dish"}}');
    }
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise((resolve) => server.close(resolve)));

  const vite = await createViteServer({
    mode: 'test',
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, watch: null, ws: false },
  });
  t.after(() => vite.close());
  const { default: api, sessionEvents } = await vite.ssrLoadModule('/src/lib/api.js');
  api.defaults.baseURL = 'http://127.0.0.1:' + server.address().port;
  const { createRecipe, remixRecipe, updateRecipe } = await vite.ssrLoadModule(
    '/src/features/recipes/api/recipe-writes.js',
  );
  const { getRecipeComments, getRecipeRemixes } = await vite.ssrLoadModule(
    '/src/features/recipes/api/recipe-pagination.js',
  );
  const { RecipeFormSchema, EditRecipeFormSchema } = await vite.ssrLoadModule(
    '/src/features/recipes/schemas/recipe-form-schema.js',
  );
  const coverImage = new File(['fixture-bytes'], 'cover.png', { type: 'image/png' });
  const draft = {
    title: '  Lentil soup  ',
    coverImage,
    cookingTime: 'quick',
    dishType: 'main',
    ingredients: [{ name: ' Lentils ', measurement: 'cup', amount: '2' }],
    instructions: '  Simmer until tender.  ',
  };

  await t.test('validates measurements, quantity, and required ingredients', () => {
    assert.deepEqual(RecipeFormSchema.parse(draft).ingredients, [
      { name: 'Lentils', amount: 2, measurement: 'cup' },
    ]);
    assert.equal(RecipeFormSchema.safeParse({ ...draft, ingredients: [] }).success, false);
    for (const invalid of [{ amount: -1 }, { measurement: 'bucket' }, { name: '  ' }]) {
      assert.equal(
        RecipeFormSchema.safeParse({
          ...draft,
          ingredients: [{ ...draft.ingredients[0], ...invalid }],
        }).success,
        false,
      );
    }
    assert.equal(EditRecipeFormSchema.safeParse({ title: 'Soup' }).success, true);
  });

  await t.test('creates a recipe with a multipart image and bearer token', async () => {
    assert.equal(
      (await createRecipe(RecipeFormSchema.parse(draft), coverImage)).data.recipe._id,
      'dish',
    );
    const request = requests.at(-1);
    assert.deepEqual(
      [request.method, request.path, request.authorization],
      ['POST', '/recipes/', 'Bearer test-session'],
    );
    assert.equal(request.form.get('title'), 'Lentil soup');
    assert.equal(request.form.get('instructions'), 'Simmer until tender.');
    assert.deepEqual(JSON.parse(request.form.get('ingredients')), [
      { name: 'Lentils', amount: 2, measurement: 'cup' },
    ]);
    assert.equal(request.form.get('coverImage').name, 'cover.png');
    assert.equal(await request.form.get('coverImage').text(), 'fixture-bytes');
  });

  await t.test('edits and remixes without replacing an existing image', async () => {
    await updateRecipe('dish', EditRecipeFormSchema.parse(draft), null);
    assert.deepEqual([requests.at(-1).method, requests.at(-1).path], ['PUT', '/recipes/dish']);
    assert.equal(requests.at(-1).form.has('coverImage'), false);
    await remixRecipe(
      'dish',
      RecipeFormSchema.parse({ ...draft, remixNote: '  Extra herbs  ' }),
      null,
    );
    assert.deepEqual(
      [requests.at(-1).method, requests.at(-1).path],
      ['POST', '/recipes/dish/remix'],
    );
    assert.equal(requests.at(-1).form.has('coverImage'), false);
    assert.equal(requests.at(-1).form.get('remixNote'), 'Extra herbs');
    await remixRecipe('dish', RecipeFormSchema.parse({ ...draft, remixNote: '  ' }), coverImage);
    assert.equal(requests.at(-1).form.has('remixNote'), false);
    assert.equal(requests.at(-1).form.get('coverImage').name, 'cover.png');
  });

  await t.test(
    'requests the selected comment and remix page and honors server totals',
    async () => {
      assert.deepEqual(await getRecipeComments('dish', { page: 2, limit: 3, fallbackCount: 1 }), {
        items: [{ _id: 'comment' }],
        totalPages: 3,
      });
      assert.deepEqual(
        [requests.at(-1).path, requests.at(-1).search],
        ['/recipes/dish/comments', 'page=2&limit=3'],
      );
      assert.deepEqual(await getRecipeRemixes('dish', { page: 3, limit: 3 }), {
        items: [{ _id: 'remix' }],
        totalPages: 4,
      });
      assert.deepEqual(
        [requests.at(-1).path, requests.at(-1).search],
        ['/recipes/dish/remixes', 'page=3&limit=3'],
      );
    },
  );

  await t.test('cancels a superseded suggestions request', async () => {
    const { getRecipeSuggestions } = await vite.ssrLoadModule('/src/features/recipes/api/recipe-reads.js');
    const controller = new AbortController();
    const pending = assert.rejects(getRecipeSuggestions('hot pot', controller.signal), { code: 'ERR_CANCELED' });
    while (!releaseSuggestions) await new Promise((resolve) => setTimeout(resolve, 5));
    assert.deepEqual([requests.at(-1).path, requests.at(-1).search], ['/recipes/suggest', 'q=hot+pot']);
    controller.abort();
    releaseSuggestions();
    await pending;
  });

  await t.test('a rejected stale request preserves a renewed session', async () => {
    let expirations = 0;
    sessionEvents.addEventListener('expired', () => { expirations++; });
    const pending = assert.rejects(api.get('/auth/expired'), { status: 401 });
    while (!rejectSession) await new Promise((resolve) => setTimeout(resolve, 5));
    storage.set('token', 'renewed');
    rejectSession();
    await pending;
    assert.equal(storage.get('token'), 'renewed');
    assert.equal(expirations, 0);
    assert.deepEqual((await api.get('/auth/me')).data, { id: 'chef' });
    storage.set('token', 'expired');
    await assert.rejects(api.get('/auth/me'), { status: 401 });
    assert.equal(storage.has('token'), false);
    assert.equal(expirations, 1);
    await assert.rejects(api.get('/auth/me'), { status: 401 });
    assert.equal(expirations, 1);
  });
});
