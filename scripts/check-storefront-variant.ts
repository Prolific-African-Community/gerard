// Post-build guard: fails the build if the prerendered `/` page is not the storefront of the application
// being built (prevents a Novotralux deployment from publishing the Gerard storefront, and vice versa).
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { resolveStorefrontVariant, STOREFRONT_MARKERS, type StorefrontVariant } from '../lib/runtime/storefront'

export function assertStorefrontHtml(html: string, expected: StorefrontVariant) {
  const other: StorefrontVariant = expected === 'novotralux' ? 'gerard' : 'novotralux'
  if (!html.includes(STOREFRONT_MARKERS[expected])) throw new Error(`STOREFRONT_MISMATCH: "/" does not contain the ${expected} storefront`)
  if (html.includes(STOREFRONT_MARKERS[other])) throw new Error(`STOREFRONT_MISMATCH: "/" contains the ${other} storefront`)
}

if (process.argv[1] && path.resolve(process.argv[1]).endsWith('check-storefront-variant.ts')) {
  const expected = resolveStorefrontVariant(process.env.NEXT_PUBLIC_GERARD_APPLICATION)
  const distDir = process.env.GERARD_BUILD_OUTPUT || '.next'
  const file = path.join(distDir, 'server', 'pages', 'index.html')
  assertStorefrontHtml(readFileSync(file, 'utf8'), expected)
  console.log(`storefront check: "/" is the ${expected} storefront (${file})`)
}
