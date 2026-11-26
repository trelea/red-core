import { devalonHumansTxtResponse } from '@devalon.dev/credits/next';
import { devalonAgentConfig } from '@/lib/devalon';

// Static at build time; the library owns the marked credit block.
export const dynamic = 'force-static';

export function GET() {
  return devalonHumansTxtResponse(devalonAgentConfig);
}
