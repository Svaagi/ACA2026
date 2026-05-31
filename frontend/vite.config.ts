import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const BACKEND_URL = 'http://localhost:3000';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/recipe': {
        target: BACKEND_URL,
        changeOrigin: true,
      },
      '/ingredient': {
        target: BACKEND_URL,
        changeOrigin: true,
      },
    },
  },
});
