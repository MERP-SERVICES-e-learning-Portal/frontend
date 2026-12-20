import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

const isDocker = process.env.DOCKER_DEV === 'true';
const port = Number(process.env.VITE_PORT || 5173);
const proxyTarget = process.env.VITE_PROXY_TARGET || 'http://localhost:14000';

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
  build: {
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'query-vendor': ['@tanstack/react-query'],
          'icons-vendor': ['lucide-react'],
        },
      },
    },
  },
  cacheDir: isDocker ? '/tmp/.vite' : 'node_modules/.vite',
  server: {
    host: isDocker ? '0.0.0.0' : 'localhost',
    port,
    strictPort: true,
    watch: {
      usePolling: isDocker || process.env.VITE_USE_POLLING === 'true',
      interval: 150,
      ignored: ['**/node_modules/**', '**/.git/**', '**/dist/**'],
    },
    hmr: {
      host: process.env.VITE_HMR_HOST || 'localhost',
      port,
      clientPort: Number(process.env.VITE_HMR_CLIENT_PORT || port),
    },
    proxy: {
      '/api': {
        target: proxyTarget,
        changeOrigin: true,
        ws: true,
      },
    },
  },
});
