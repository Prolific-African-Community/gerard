import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolveStorefrontVariant, STOREFRONT_MARKERS } from '../lib/runtime/storefront'
import { assertStorefrontHtml } from '../scripts/check-storefront-variant'

assert.equal(resolveStorefrontVariant('novotralux'), 'novotralux')
assert.equal(resolveStorefrontVariant(undefined), 'gerard')
assert.equal(resolveStorefrontVariant('gerard-standard'), 'gerard')

assert.doesNotThrow(() => assertStorefrontHtml(`<img src="/${STOREFRONT_MARKERS.novotralux}">`, 'novotralux'))
assert.throws(() => assertStorefrontHtml(`<title>${STOREFRONT_MARKERS.gerard}</title>`, 'novotralux'), /STOREFRONT_MISMATCH/)
assert.throws(() => assertStorefrontHtml(`<img src="/${STOREFRONT_MARKERS.novotralux}">`, 'gerard'), /STOREFRONT_MISMATCH/)

// The variant must be chosen from the build-time application id, never from the request hostname.
const index = readFileSync('pages/index.tsx', 'utf8')
assert.match(index, /NEXT_PUBLIC_GERARD_APPLICATION/)
assert.doesNotMatch(index, /hostname|req\.headers|window\.location/)
// The production build runs the guard.
const pkg = JSON.parse(readFileSync('package.json', 'utf8'))
assert.match(pkg.scripts.build, /next build && tsx scripts\/check-storefront-variant\.ts$/)
console.log('storefront-variant tests passed')
