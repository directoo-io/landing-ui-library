import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const srcDir = path.join(rootDir, 'src');
const libDir = path.join(rootDir, 'lib');

fs.rmSync(libDir, { recursive: true, force: true });
fs.mkdirSync(libDir, { recursive: true });

const entryPoints = [
  'index.ts',
  'entries/effects.ts',
  'entries/sections.ts',
  'entries/themes/antera.ts',
  'entries/themes/saffron-ember.ts',
  'entries/themes/kalingapatnam.ts',
  'entries/themes/le-tosoro.ts',
  'entries/themes/seadock.ts',
  'entries/themes/maryadaramanna.ts',
  'entries/themes/refined-one.ts',
].map((rel) => path.join(srcDir, rel));

const sharedOptions = {
  entryPoints,
  bundle: true,
  sourcemap: true,
  sourcesContent: false,
  jsx: 'automatic',
  external: ['react', 'react-dom', 'react/jsx-runtime'],
  outbase: srcDir,
  outdir: libDir,
};

// 1. ESM build (.js) with code splitting
await esbuild.build({
  ...sharedOptions,
  format: 'esm',
  splitting: true,
  chunkNames: 'chunks/[name]-[hash]',
});

// 2. CJS build (.cjs)
await esbuild.build({
  ...sharedOptions,
  format: 'cjs',
  outExtension: { '.js': '.cjs' },
});

// 3. Copy root-styles.css
fs.copyFileSync(path.join(srcDir, 'root-styles.css'), path.join(libDir, 'root-styles.css'));

// 4. Generate TypeScript declarations (.d.ts)
execSync('npx tsc -p tsconfig.lib.json', { cwd: rootDir, stdio: 'inherit' });

// 5. Post-process lib/ outputs:
//    - Prepend 'use client'; to .js / .cjs bundles for Next.js App Router / RSC compatibility
//    - Rewrite extensionless relative specifiers in .d.ts files for Node16/NodeNext moduleResolution
function walkDir(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkDir(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

function resolveDtsSpecifier(fromFile, spec) {
  if (!spec.startsWith('./') && !spec.startsWith('../')) return spec;
  if (/\.(js|mjs|cjs|json|css)$/i.test(spec)) return spec;
  const base = path.resolve(path.dirname(fromFile), spec);
  if (fs.existsSync(`${base}.d.ts`) || fs.existsSync(`${base}.js`)) {
    return `${spec}.js`;
  }
  if (fs.existsSync(path.join(base, 'index.d.ts')) || fs.existsSync(path.join(base, 'index.js'))) {
    return `${spec.replace(/\/+$/, '')}/index.js`;
  }
  return `${spec}.js`;
}

for (const file of walkDir(libDir)) {
  if (file.endsWith('.js') || file.endsWith('.cjs')) {
    const code = fs.readFileSync(file, 'utf8');
    if (!code.startsWith("'use client'") && !code.startsWith('"use client"')) {
      fs.writeFileSync(file, `'use client';\n${code}`);
    }
  } else if (file.endsWith('.d.ts')) {
    const dts = fs.readFileSync(file, 'utf8');
    const updated = dts.replace(
      /(from\s+|import\s*\(\s*)(['"])(\.\.?\/[^'"]+)\2/g,
      (_match, prefix, quote, spec) => `${prefix}${quote}${resolveDtsSpecifier(file, spec)}${quote}`,
    );
    if (updated !== dts) {
      fs.writeFileSync(file, updated);
    }
  }
}

console.log('Built npm library into lib/');
