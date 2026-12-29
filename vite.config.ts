import { defineConfig } from 'vite';

export default defineConfig({
  // Tauri loads bundled assets from its custom protocol; relative paths also
  // keep the exact build usable from a static web host.
  base: './',
  clearScreen: false,
  server: {
    strictPort: true,
    host: '127.0.0.1',
    port: 1420,
    watch: { ignored: ['**/src-tauri/**'] },
  },
  build: {
    target: ['es2022', 'chrome105', 'safari13'],
    minify: 'esbuild',
    sourcemap: false,
  },
});
