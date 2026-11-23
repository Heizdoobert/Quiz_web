import esbuild from 'esbuild';
import fs from 'node:fs/promises';

await fs.mkdir('dist', { recursive: true });

// 1. Build ESM bundle with CSS extraction
const result = await esbuild.build({
  entryPoints: ['src/index.ts'],
  bundle: true,
  outfile: 'dist/index.mjs',
  format: 'esm',
  sourcemap: true,
  external: ['react', 'react-dom'],
});

// 2. Build CJS bundle
await esbuild.build({
  entryPoints: ['src/index.ts'],
  bundle: true,
  outfile: 'dist/index.cjs',
  format: 'cjs',
  sourcemap: true,
  external: ['react', 'react-dom'],
});

// 3. Ensure styles.css includes both tokens and component styles
try {
  let css = '';
  try {
    const tokens = await fs.readFile('src/styles/tokens.css', 'utf-8');
    css += tokens + '\n';
  } catch (e) {}
  try {
    const indexCss = await fs.readFile('dist/index.css', 'utf-8');
    css += indexCss;
  } catch (e) {}
  await fs.writeFile('dist/styles.css', css.trim());
} catch (e) {
  // Ignored if tokens already emitted
}

console.log('✔ packages/ui build completed successfully');
