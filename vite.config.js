import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Served from https://nikzb.github.io/combo-lock-helper/
  base: '/combo-lock-helper/',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
  },
});
