import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parse } from './index.js'

test('parse', () => {
  assert.deepEqual(parse(' a  b '), ['a', 'b'])
})
