import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// En GitHub Pages la página vive en /viaje-para-conocerme/
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/viaje-para-conocerme/' : '/',
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: { output: { manualChunks: { three: ['three', '@react-three/fiber'], gsap: ['gsap'] } } },
  },
}));
