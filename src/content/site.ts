export const SITE_METADATA = {
  brand: 'Halden',
  product: 'Halden Iris',
  title: 'Halden Iris — The Full-Frame Architecture',
  tagline: 'Precision crafted full-frame mirrorless camera system.',
  description: 'An original full-frame camera system available in Iris S, Iris Pro, and Iris Cine models. A concept design showcase.',
  conceptNotice: 'Halden Iris is an original, fictional concept product created for design and interaction demonstration. All specifications, prices and claims are illustrative.',
  locale: 'en-IN',
  currency: 'INR',
  supportEmail: 'concept-support@halden-iris.internal',
};

/**
 * Absolute origin used for canonical URLs, Open Graph and the sitemap.
 * Overridable per deployment; the fallback matches scripts/sitemap defaults.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://halden-iris.example';
