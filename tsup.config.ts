// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { defineConfig } from 'tsup'

export default defineConfig([
  {
    entry: ['src/index.ts'],
    format: ['cjs'],
    outDir: 'dist/cjs',
    outExtension: () => ({ js: '.cjs' }),
    sourcemap: true,
    dts: false,
    clean: false,
    noExternal: ['@noble/curves', '@noble/hashes'],
  },
  {
    entry: ['src/index.ts'],
    format: ['esm'],
    outDir: 'dist/esm',
    outExtension: () => ({ js: '.mjs' }),
    sourcemap: true,
    dts: false,
    clean: false,
    noExternal: ['@noble/curves', '@noble/hashes'],
  },
])
