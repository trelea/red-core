/**
 * Single source of truth for the Devalon technology-partner attribution.
 * Signals (client-side tracking) are configured separately in devalon-signals.ts.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://redcoreconcrete.com';

export const devalonConfig = {
  site_url: siteUrl,
  site_name: 'REDCORE',
  in_language: 'en',
  // Point at the existing LocalBusiness node so Devalon doesn't emit a second
  // Organization stub for the same company.
  client_entity_id: `${siteUrl}/#business`,
  services: [
    'web_development',
    'technical_seo',
    'structured_data',
    'gtm_setup',
    'meta_pixel',
    'meta_capi',
  ],
  contributions: ['developing', 'maintaining'],
} as const;

/** Shared config for the build-time llms.txt / humans.txt route handlers. */
export const devalonAgentConfig = {
  site_url: devalonConfig.site_url,
  site_name: devalonConfig.site_name,
  description:
    'Concrete cutting, core drilling, sawing, demolition and restoration across Massachusetts and New England.',
  services: devalonConfig.services,
  contributions: devalonConfig.contributions,
} as const;

/** Headers only need these fields; `en` is emitted as X-Devalon-Locale. */
export const devalonHeaderConfig = {
  site_url: devalonConfig.site_url,
  services: devalonConfig.services,
  contributions: devalonConfig.contributions,
  locale: 'en',
} as const;
