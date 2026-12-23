import path from 'node:path'; import fs from 'node:fs'; import {builtinModules} from 'node:module';
import {defineConfig} from 'vite'; import react from '@vitejs/plugin-react';
export default (lib, {alias = [], plugins = [], extra = {}, exts} = {}) => {
  const root = path.resolve('/home/claude/live', lib), C = '/home/claude/live/common', missing = new Map();
  const has = f => fs.existsSync(path.join(root, f));
  return defineConfig({
    root, base: './', logLevel: 'warn', define: {'process.env.NODE_ENV': '"production"', 'process.env': '{}', global: 'globalThis', ...extra.define},
    resolve: {dedupe: ['react', 'react-dom'], alias: [
      {find: '@live/demos', replacement: root + '/demos.gen.tsx'}, {find: '@live/setup', replacement: has('setup.tsx') ? root + '/setup.tsx' : C + '/setup.tsx'},
      {find: /^next\/link$/, replacement: C + '/shims/link.tsx'}, {find: /^next\/image$/, replacement: C + '/shims/image.tsx'}, {find: /^next\/navigation$/, replacement: C + '/shims/navigation.ts'}, {find: /^next\/dynamic$/, replacement: C + '/shims/dynamic.tsx'}, {find: /^next\/font\/.*$/, replacement: C + '/shims/font.ts'}, {find: /^next$/, replacement: C + '/shims/navigation.ts'}, ...alias]},
    plugins: [react(), ...plugins, {name: 'unresolved', enforce: 'post', async resolveId(id, imp, o) {
      if (id.startsWith('\0') || !imp) return; const base = id.split('?')[0];
      if (/^[./]/.test(base) && !path.isAbsolute(base) || !base.startsWith('.')) { const r = await this.resolve(id, imp, {...o, skipSelf: true}); if (r) return r; }
      if (!missing.has(id)) missing.set(id, imp.replace(root, '')); return '\0stub:' + id.replace(/\.css$/, '-css');
    }, load(id) { if (id.startsWith('\0stub:')) return {code: 'const p=()=>null;export default p;', syntheticNamedExports: 'default'}; }, buildEnd() { for (const [k, v] of missing) console.log('MISSING', k, '<-', v); }}],
    build: {outDir: `/home/claude/live/out/${lib}`, emptyOutDir: true, chunkSizeWarningLimit: 9999, assetsInlineLimit: 2048, target: 'es2022', reportCompressedSize: false, ...extra.build},
    css: extra.css,
  });
};
