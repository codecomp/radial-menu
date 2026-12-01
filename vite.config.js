import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';
import tailwindcss from '@tailwindcss/vite';

// Builds the mod's client code from src/ into client/, which is the folder the game serves.
//
// - index.js keeps its `export default (params, api) => ...` signature (library mode, ES module output).
// - Everything is bundled into a single client/index.js (dynamic imports are inlined).
// - skill-data.js is NOT bundled: the game serves it from renewal/client/ or pre-renewal/client/ next to
//   the built files, so the import is left as-is.
// - CSS is meant to be imported with `?inline` and injected into the overlay's shadow root, so no .css file is emitted.
const SKILL_DATA = './skill-data.js';

export default defineConfig(({ mode }) => ({
    plugins: [preact(), tailwindcss()],
    build: {
        outDir: 'client',
        emptyOutDir: true,
        target: 'es2022',
        minify: mode !== 'development',
        sourcemap: mode === 'development' ? 'inline' : false,
        lib: {
            entry: 'src/index.jsx',
            formats: ['es'],
            fileName: () => 'index.js',
        },
        rollupOptions: {
            external: (id) => id === SKILL_DATA,
            output: {
                codeSplitting: false,
            },
        },
    },
}));
