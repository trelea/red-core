import { DevalonJsonLd } from '@devalon.dev/credits/next';
import { devalonConfig, siteUrl } from '@/lib/devalon';

/**
 * Renders the Devalon attribution JSON-LD for a single canonical URL.
 * Must stay a Server Component: the script belongs in the initial HTML.
 *
 * The homepage omits `page_url` because its canonical URL is the site root:
 * adding a WebPage node there would duplicate the WebSite node's URL and fail
 * the strict metadata-overlap check. The WebSite node already identifies it.
 */
export default function DevalonCredit({ pagePath }: { pagePath?: string }) {
  return (
    <DevalonJsonLd
      {...devalonConfig}
      {...(pagePath ? { page_url: `${siteUrl}${pagePath}` } : {})}
    />
  );
}
