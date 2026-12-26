import assert from 'node:assert/strict';
import { test } from 'node:test';

import { slug } from './slug.js';

test('joins words', () => assert.equal(slug('Hello, big World!'), 'hello-big-world'));
test('drops apostrophes', () => assert.equal(slug("It's here"), 'its-here'));
test('keeps letters with accents', () => assert.equal(slug('Café'), 'cafe'));
