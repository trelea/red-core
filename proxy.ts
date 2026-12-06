// proxy.ts — Next.js 16
import { NextResponse, type NextRequest } from 'next/server';
import { with_devalon_meta_params } from '@devalon.dev/credits/next/meta-param-builder';

const devalonMeta = {
  // Registrable domain(s), not full hostnames. Add every domain you serve.
  domains: ['redcoreconcrete.com'],
};

export function proxy(request: NextRequest) {
  const response = NextResponse.next();
  return with_devalon_meta_params(response, request, devalonMeta);
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
