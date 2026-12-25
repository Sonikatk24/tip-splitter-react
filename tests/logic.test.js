import test from 'node:test'
import assert from 'node:assert'
import { share } from '../src/logic.js'

test('share', () => {
  assert.strictEqual(share(100,10,2), "55.00")
})
