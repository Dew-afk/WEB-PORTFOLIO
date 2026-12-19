// Run: npm run check
import assert from 'node:assert/strict'
import { sample, blend, toPath, N, W } from './signal.ts'

for (const s of ['flat', 'sine', 'circuit', 'pulse'] as const) {
  const xs = sample(s)
  assert.equal(xs.length, N, `${s} length`)
  assert.ok(xs.every((x) => Number.isFinite(x) && x >= 0 && x <= W), `${s} stays inside the viewBox`)
}
const a = sample('flat'), b = sample('sine')
assert.deepEqual(blend(a, b, 0), a)
assert.deepEqual(blend(a, b, 1), b)
assert.ok(toPath(a).startsWith('M12.00 0.0L'))
console.log('signal: ok')
