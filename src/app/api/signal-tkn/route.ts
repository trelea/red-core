import { createDevalonSignalJwt } from '@devalon.dev/credits/signals';

export const dynamic = 'force-dynamic';

const NO_STORE = { 'Cache-Control': 'no-store' } as const;

/**
 * Mints the short-lived (<= 5 min) JWT that authorizes event forwarding to
 * signal.devalon.dev. The signing secret stays server-side; the browser only
 * ever sees the token.
 */
export async function GET() {
  const secret = process.env.DEVALON_SIGNING_SECRET;
  const pixelId = process.env.NEXT_PUBLIC_DEVALON_PIXEL_ID;
  const origin =
    process.env.DEVALON_SIGNAL_ORIGIN ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    'https://redcoreconcrete.com';

  if (!secret || !pixelId || !/^\d+$/.test(pixelId)) {
    return new Response('Signals are not configured', {
      status: 500,
      headers: NO_STORE,
    });
  }

  try {
    const jwt = await createDevalonSignalJwt({
      secret,
      pixel_id: pixelId,
      origin,
      logs: process.env.NODE_ENV === 'development',
    });
    return new Response(jwt, {
      headers: { ...NO_STORE, 'Content-Type': 'text/plain; charset=utf-8' },
    });
  } catch {
    return new Response('Unable to mint signal token', {
      status: 500,
      headers: NO_STORE,
    });
  }
}
