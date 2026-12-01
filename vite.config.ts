import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        calcul_seccions_v2: fileURLToPath(new URL('./calcul_seccions_v2/index.html', import.meta.url)),
      },
    },
  },
});
