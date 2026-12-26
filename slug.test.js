import assert from 'node:assert/strict';
import { test } from 'node:test';

import { slug } from './slug.js';

test('joins words', () => assert.equal(slug('Hello, big World!'), 'hello-big-world'));
test('keeps the letters below accents', () => assert.equal(slug('Café Über'), 'cafe-uber'));
