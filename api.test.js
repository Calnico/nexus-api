import { test } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { app } from './app.js';

test('API de salud, catálogo, detalle y errores 404', async () => {
  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const url = `http://127.0.0.1:${server.address().port}`;
  try {
    const health = await fetch(`${url}/health`);
    assert.equal((await health.json()).status, 'ok');
    const response = await fetch(`${url}/books`);
    assert.equal(response.status, 200);
    const books = await response.json();
    assert.equal(books.length, 4);
    const detail = await fetch(`${url}/books/${books[0].id}`);
    assert.deepEqual(await detail.json(), books[0]);
    assert.equal((await fetch(`${url}/books/no-existe`)).status, 404);
    assert.equal((await fetch(`${url}/no-existe`)).status, 404);
  } finally {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
});
