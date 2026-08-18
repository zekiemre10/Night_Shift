import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
  resolve: {
    alias: {
      // tsconfig.json'daki "@/*" yolu ile ayni tutulmali.
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5173,
    open: false,
  },
  build: {
    target: 'es2022',
    sourcemap: true,
    /* Phaser tek parca ~1.2 MB; code-splitting bu asamada anlamsiz, uyariyi susturuyoruz. */
    chunkSizeWarningLimit: 1500,
  },
});
