'use client';

import {
  set_signal_jwt_provider,
  signal,
  type devalon_signal_options,
  type devalon_user_data,
} from '@devalon.dev/credits/signals';

/**
 * The signing secret never leaves the server. Register the provider once on
 * the client so every signal() gets a fresh short-lived JWT automatically
 * (including retries after a token rejection).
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
  name: Parameters<typeof signal>[0],
  params?: Record<string, unknown>,
  options?: devalon_signal_options,
) {
  // No eventId is generated here: signal() mints one and uses it for both the
  // Pixel (eventID) and the forwarded CAPI envelope, which is what dedupes them.
  return signal(name, params, options);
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
