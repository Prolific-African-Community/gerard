import GerardHomePage from '../components/home/GerardHomePage'
import NovotraluxHome from '../components/storefront/NovotraluxHome'
import { resolveStorefrontVariant } from '../lib/runtime/storefront'

// Inlined at build time: each Vercel project builds exactly one storefront (see lib/runtime/storefront.ts).
const variant = resolveStorefrontVariant(process.env.NEXT_PUBLIC_GERARD_APPLICATION)

export default variant === 'novotralux' ? NovotraluxHome : GerardHomePage
