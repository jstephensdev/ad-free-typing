import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  server: {
    // listen on all interfaces so the app is reachable from outside the container
    host: true,
    port: 3000,
    strictPort: true
  },
  build: {
    outDir: 'build',
    // the notices of every bundled package, linked from public/credits.html
    license: { fileName: 'licenses/third-party.txt' }
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.ts'
  }
});
