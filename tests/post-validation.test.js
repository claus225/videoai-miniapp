import test from 'node:test'
import assert from 'node:assert/strict'
import { createSocialPost, validateSocialPost } from '../src/lib/post-validation.js'

const now = new Date('2026-12-05T12:00:00.000Z')

test('rejects an empty publication', () => {
  const result = validateSocialPost({ content: '  ', status: 'draft' }, now)
  assert.equal(result.valid, false)
  assert.ok(result.errors.some(error => error.field === 'content'))
})

test('accepts a draft without social channels', () => {
  const post = createSocialPost({ content: '  Bonjour KREA  ', status: 'draft' }, { now, id: 'draft-1' })
  assert.equal(post.content, 'Bonjour KREA')
  assert.deepEqual(post.channels, [])
  assert.equal(post.status, 'draft')
})

test('requires channels and a future date for scheduled posts', () => {
  const result = validateSocialPost({ content: 'Publication', status: 'scheduled', channels: [], scheduledAt: '2026-12-05T11:00:00.000Z' }, now)
  assert.equal(result.valid, false)
  assert.ok(result.errors.some(error => error.code === 'required'))
  assert.ok(result.errors.some(error => error.code === 'date_not_future'))
})

test('deduplicates channels and normalizes a valid scheduled post', () => {
  const result = validateSocialPost({
    content: '  Nouveau post  ',
    status: 'scheduled',
    channels: ['instagram', 'instagram', 'youtube'],
    scheduledAt: '2026-12-06T12:00:00.000Z',
  }, now)
  assert.equal(result.valid, true)
  assert.deepEqual(result.value.channels, ['instagram', 'youtube'])
  assert.equal(result.value.content, 'Nouveau post')
})

test('rejects unknown social networks', () => {
  const result = validateSocialPost({
    content: 'Publication',
    status: 'scheduled',
    channels: ['instagram', 'unknown-network'],
    scheduledAt: '2026-12-06T12:00:00.000Z',
  }, now)
  assert.equal(result.valid, false)
  assert.ok(result.errors.some(error => error.code === 'invalid_channel'))
})
