import fs from 'node:fs';
import path from 'node:path';

const ctsPath = path.resolve('node_modules/@supabase/supabase-js/dist/index.d.cts');
const mtsPath = path.resolve('node_modules/@supabase/supabase-js/dist/index.d.mts');

if (fs.existsSync(ctsPath) && !fs.existsSync(mtsPath)) {
  fs.copyFileSync(ctsPath, mtsPath);
  console.log('✔ Created @supabase/supabase-js index.d.mts');
}

const reactDomTypes = path.resolve('node_modules/@types/react-dom/index.d.ts');
if (fs.existsSync(path.dirname(reactDomTypes))) {
  fs.writeFileSync(
    reactDomTypes,
    `import type { ReactNode } from 'react';\nexport function createPortal(children: ReactNode, container: Element | DocumentFragment, key?: null | string): any;\nexport function flushSync<R>(fn: () => R): R;\n`
  );
}

const fixTypes = [
  'node_modules/@types/chai/index.d.ts',
  'node_modules/@types/estree/index.d.ts',
];
for (const p of fixTypes) {
  const full = path.resolve(p);
  const dir = path.dirname(full);
  if (fs.existsSync(dir) && !fs.existsSync(full)) {
    fs.writeFileSync(full, 'export {};\n');
  }
}


