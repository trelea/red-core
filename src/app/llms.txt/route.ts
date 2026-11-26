import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { devalonLlmsTxtResponse } from '@devalon.dev/credits/next';
import { devalonAgentConfig } from '@/lib/devalon';

// Generate once at build time from the versioned source text. The library
// inserts/updates its credit block between the devalon markers idempotently.
export const runtime = 'nodejs';
export const dynamic = 'force-static';

export async function GET() {
  const source = await readFile(
    path.join(process.cwd(), 'content/llms.md'),
    'utf8',
  );

  return devalonLlmsTxtResponse({ ...devalonAgentConfig, source });
}
