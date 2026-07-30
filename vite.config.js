import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: '0.0.0.0',
    allowedHosts: true, // Allow external tunnel hosts like localtunnel, localhost.run, etc.
  },
  preview: {
    port: 4173,
    host: '0.0.0.0',
    allowedHosts: true,
  }
});
