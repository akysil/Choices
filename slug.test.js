import assert from 'node:assert/strict';
import { test } from 'node:test';

import { slug } from './slug.js';

test('joins words', () => assert.equal(slug('Hello, big World!'), 'hello-big-world'));
test('keeps the letters below accents', () => assert.equal(slug('Café Über'), 'cafe-uber'));
test('keeps digits', () => assert.equal(slug('Top 10 tips'), 'top-10-tips'));
test('drops apostrophes', () => assert.equal(slug("It's here"), 'its-here'));
