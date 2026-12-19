import assert from 'node:assert/strict'
import { readMissionChatImage, missionChatImageLimit } from '../lib/dispatch/mission-chat-image'
const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jGqkAAAAASUVORK5CYII=', 'base64')
const uri = 'data:image/png;base64,' + png.toString('base64')
assert.deepEqual(readMissionChatImage(uri), { mime: 'image/png', bytes: png })
assert.equal(readMissionChatImage(uri.replace('image/png', 'image/jpeg')), null)
assert.equal(readMissionChatImage(uri + ' '), null)
assert.equal(readMissionChatImage('data:image/svg+xml;base64,PHN2Zz4='), null)
assert.equal(readMissionChatImage('data:image/png;base64,' + 'A'.repeat(Math.ceil(missionChatImageLimit / 3) * 4 + 4)), null)
assert.equal(readMissionChatImage('https://example.com/photo.png'), null)
console.log('PASS: mission chat image validation and byte-for-byte preservation')
