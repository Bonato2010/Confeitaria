import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer';

export default defineConfig({
  plugins: [
    react(),
    ViteImageOptimizer({
      includePublic: true,
      logStats: true,
      jpg: {
        quality: 82,
        mozjpeg: true,
      },
      jpeg: {
        quality: 82,
        mozjpeg: true,
      },
      png: {
        quality: 82,
      },
      webp: {
        quality: 82,
      },
    }),
  ],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
