import { test } from 'node:test'
import assert from 'node:assert/strict'
import { toTs } from './index.js'

test('toTs', () => {
  assert.equal(toTs('a b'), 'type a = unknown\ntype b = unknown')
})

test('toTs with no names', () => {
  assert.equal(toTs('  '), '')
})
