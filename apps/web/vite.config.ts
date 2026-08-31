import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  optimizeDeps: {
    // Le design system est distribué en SOURCE (.vue + .js). Sans exclusion,
    // Vite pré-empaquette les exports JS tandis que les composants .vue sont
    // servis bruts : deux instances du module, et les Symbol provide/inject
    // (toasts, thème) ne correspondent plus. L'exclure garantit une instance.
    exclude: ['altoneo-charting'],
  },
  server: {
    port: 5173,
    proxy: {
      // En développement, l'API tourne sur un port décalé.
      '/api': {
        target: process.env.API_DEV_URL ?? 'http://localhost:3100',
        changeOrigin: true,
      },
    },
  },
  build: { outDir: 'dist', sourcemap: true },
});
