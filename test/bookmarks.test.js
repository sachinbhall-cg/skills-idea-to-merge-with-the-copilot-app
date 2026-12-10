import assert from 'node:assert/strict';
import test from 'node:test';
import { formatBookmark, loadBookmarks, normalizeUrl } from '../src/lib/bookmarks.js';

test('normalizes URLs with and without https to the same saved value', () => {
  assert.equal(normalizeUrl('www.example.com'), 'https://www.example.com/');
  assert.equal(normalizeUrl('https://www.example.com'), 'https://www.example.com/');
});

test('recovers from empty, corrupted, legacy, and non-array storage values', () => {
  for (const stored of [null, '', '{broken', '"legacy value"', '{"url":"https://example.com"}']) {
    assert.deepEqual(loadBookmarks(stored), []);
  }
  assert.deepEqual(loadBookmarks('[]'), []);
});

test('drops malformed entries while loading valid bookmarks', () => {
  assert.deepEqual(
    loadBookmarks(JSON.stringify([
      { url: 'https://example.com/', slug: 'mona-7fk2' },
      { url: 'not a URL', slug: 'mona-8gL3' },
      { url: 'https://example.org/', slug: 'invalid' },
      null,
    ])),
    [{ url: 'https://example.com/', slug: 'mona-7fk2' }],
  );
});

test('formats a bookmark with the exact visible separator', () => {
  assert.equal(
    formatBookmark({ url: 'https://www.example.com/', slug: 'mona-7fk2' }),
    'https://www.example.com/ :: mona-7fk2',
  );
});
