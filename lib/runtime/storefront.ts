// The public storefront rendered at `/` is fixed at build time by the application the deployment is built for
// (NEXT_PUBLIC_GERARD_APPLICATION, set by `npm run novotralux:build`). It never depends on the request hostname.
export type StorefrontVariant = 'gerard' | 'novotralux'

export function resolveStorefrontVariant(application: string | undefined): StorefrontVariant {
  return application?.trim() === 'novotralux' ? 'novotralux' : 'gerard'
}

// Markers present in the prerendered `/` HTML of each variant; used by scripts/check-storefront-variant.ts.
export const STOREFRONT_MARKERS: Record<StorefrontVariant, string> = {
  gerard: 'Gerard — Quand tout roule',
  novotralux: 'logo-novotralux3.png',
}
