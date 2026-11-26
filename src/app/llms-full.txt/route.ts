import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { devalonLlmsTxtResponse } from '@devalon.dev/credits/next';
import { devalonAgentConfig } from '@/lib/devalon';

// Same idempotent Devalon block as /llms.txt, added to the extended context.
export const runtime = 'nodejs';
export const dynamic = 'force-static';

export async function GET() {
  const source = await readFile(
    path.join(process.cwd(), 'content/llms-full.md'),
    'utf8',
  );

  return devalonLlmsTxtResponse({ ...devalonAgentConfig, source });
}
