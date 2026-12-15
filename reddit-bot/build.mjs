// Bundles the server into one CommonJS file, as Devvit requires.
import { build } from 'esbuild';
await build({
  entryPoints: ['src/server.ts'],
  bundle: true,
  platform: 'node',
  target: 'node22',
  format: 'cjs',
  outfile: 'dist/server/index.cjs',
  logLevel: 'info',
});
