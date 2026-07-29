import test from 'node:test';
import assert from 'node:assert/strict';
import { app } from '../src/server.js';

const server = app.listen(0);

test('GET /api/events returns available events', async () => {
  const response = await fetch(`http://127.0.0.1:${server.address().port}/api/events`);
  assert.equal(response.status, 200);
  const data = await response.json();
  assert.ok(Array.isArray(data));
  assert.ok(data.length > 0);
});

test('POST /api/book reduces seat count for valid request', async () => {
  const response = await fetch(`http://127.0.0.1:${server.address().port}/api/book`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ eventId: 1, tickets: 2 })
  });

  assert.equal(response.status, 200);
  const data = await response.json();
  assert.equal(data.success, true);
  assert.equal(data.remainingSeats, 118);
});

test('POST /api/book rejects invalid ticket quantity', async () => {
  const response = await fetch(`http://127.0.0.1:${server.address().port}/api/book`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ eventId: 1, tickets: 0 })
  });

  assert.equal(response.status, 400);
  const data = await response.json();
  assert.match(data.error, /positive integer/);
});

test('POST /api/book rejects booking when seats are insufficient', async () => {
  const response = await fetch(`http://127.0.0.1:${server.address().port}/api/book`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ eventId: 3, tickets: 999 })
  });

  assert.equal(response.status, 400);
  const data = await response.json();
  assert.match(data.error, /Not enough seats available/);
});

process.on('exit', () => server.close());
