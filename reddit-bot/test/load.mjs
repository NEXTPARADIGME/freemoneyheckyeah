// Compiles one TypeScript file and imports it, so the tests need no extra tools.
import { build } from 'esbuild';

export async function load(entry) {
  const out = await build({ entryPoints: [entry], bundle: true, format: 'esm', write: false, platform: 'node' });
  return import('data:text/javascript;base64,' + Buffer.from(out.outputFiles[0].text).toString('base64'));
}
