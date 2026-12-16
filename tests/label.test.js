import test from 'node:test';
import assert from 'node:assert/strict';
import { label } from '../src/label.js';
import { padded } from './helpers/text.js';

test('upper-cases a label', () => {
  assert.equal(label('a'), 'A');
});

test('trims a padded label', () => {
  assert.equal(label(padded('b')), 'B');
});
