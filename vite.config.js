import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: {
    port: 5172
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsInlineLimit: 4096 // inline small assets under 4kb
  }
});