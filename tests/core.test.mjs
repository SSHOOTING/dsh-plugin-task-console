import test from 'node:test'
import assert from 'node:assert/strict'
import { analyze, formatReport, redact } from '../lib/core.js'

test('analyze handles empty events', () => {
  const a = analyze([])
  assert.ok(a && typeof a === 'object')
  assert.equal(a.sampledEvents, 0)
})

test('analyze ignores malformed events without throwing', () => {
  const a = analyze([null, 1, 'x', {}, { type: 'x', data: null }])
  assert.ok(a && typeof a === 'object')
})

test('formatReport supports text and json', () => {
  const a = analyze([])
  const text = formatReport(a)
  assert.equal(typeof text, 'string')
  assert.ok(text.includes('task-console'))
  const json = formatReport(a, { json: true })
  assert.ok(JSON.parse(json))
})

test('redact strips credential-looking values', () => {
  const out = redact('token=abc123 secret: xyz')
  assert.ok(!out.includes('abc123'))
  assert.ok(out.includes('[redacted]'))
})

test('report never claims controls the plugin does not implement', () => {
  const a = analyze([{ type: 'tool/start' }, { type: 'error' }])
  const text = formatReport(a)
  assert.ok(!/Controls:/.test(text))
  for (const fake of ['pause', 'inject', 'retry-current', 'terminate']) {
    assert.ok(!text.includes(fake), `must not advertise unimplemented control: ${fake}`)
  }
  assert.ok(text.includes('Read-only · no side effects'))
})

test('analyze reports readOnly and tallies tokens/errors from real metadata', () => {
  const a = analyze([
    { type: 'request/header', data: { tokens: 10 } },
    { type: 'tool/call' },
    { type: 'error', data: { tokens: 5 } },
  ])
  assert.equal(a.readOnly, true)
  assert.equal(a.steps, 3)
  assert.equal(a.errors, 1)
  assert.equal(a.tokens, 15)
})
