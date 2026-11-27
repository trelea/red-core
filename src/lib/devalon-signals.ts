'use client';

import {
  set_signal_jwt_provider,
  signal,
  type devalon_google_emit_options,
  type devalon_signal_options,
  type devalon_user_data,
} from '@devalon.dev/credits/signals';

// Every Devalon provider is silent outside development. Override per-call
// options so no call site can accidentally enable logs in production.
const isDevelopment = process.env.NODE_ENV === 'development';

/**
 * The signing secret never leaves the server. Register the provider once on
 * the client so every signal.meta.emit() gets a fresh short-lived JWT
 * automatically (including retries after a token rejection).
 */
if (typeof window !== 'undefined') {
  set_signal_jwt_provider(async () => {
    const response = await fetch('/api/signal-tkn', { cache: 'no-store' });
    if (!response.ok) {
      throw new Error('Unable to mint Devalon signal token');
    }
    return response.text();
  });
}

/** Thin wrapper so call sites don't need to know the package's snake_case API. */
export function devalonSignal(
  name: Parameters<typeof signal.meta.emit>[0],
  params?: Record<string, unknown>,
  options?: devalon_signal_options,
) {
  // No eventId is generated here: signal.meta.emit() mints one and uses it for
  // both the Pixel (eventID) and the forwarded CAPI envelope, which dedupes them.
  return signal.meta.emit(name, params, {
    ...(options ?? {}),
    logs: isDevelopment,
  });
}

/**
 * Mirrors a tracked event into Devalon's own GTM container (private
 * `__DS_G_DL` layer). The site's existing GA4/Ads container keeps its own
 * `window.dataLayer` pushes; the two platforms are deliberately independent.
 * A no-op when the GTM loader has not installed the layer.
 */
export function devalonGoogleSignal(
  name: Parameters<typeof signal.google.emit>[0],
  params?: Record<string, unknown>,
  options?: devalon_google_emit_options,
) {
  return signal.google.emit(name, params, {
    ...(options ?? {}),
    logs: isDevelopment,
  });
}

const SERVICE_ENTRY_KEY = 'devalon_service_entry';

/** Remember which service card sent the visitor to a service page. */
export function rememberServiceEntry(destinationUrl: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(
      SERVICE_ENTRY_KEY,
      destinationUrl.startsWith('/') ? destinationUrl : `/${destinationUrl}`,
    );
  } catch {
    // sessionStorage can be unavailable (private mode / blocked cookies).
  }
}

/** Consume the entry point once, for the service page that actually loaded. */
export function consumeServiceEntry(pagePath: string): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const stored = window.sessionStorage.getItem(SERVICE_ENTRY_KEY);
    window.sessionStorage.removeItem(SERVICE_ENTRY_KEY);
    return Boolean(stored && stored === pagePath);
  } catch {
    return false;
  }
}

/** Split a single full-name field into Meta's first/last name fields. */
export function toDevalonUserData(details?: {
  fullName?: string;
  email?: string;
  phone?: string;
}): devalon_user_data | undefined {
  if (!details) return undefined;

  const parts = (details.fullName || '').trim().split(/\s+/).filter(Boolean);
  return {
    email: details.email,
    phone: details.phone,
    firstName: parts[0],
    lastName: parts.length > 1 ? parts.slice(1).join(' ') : undefined,
  };
}
