import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// LINGO se despliega en GitHub Pages como proyecto de usuario:
// https://<usuario>.github.io/LINGO/
const base = '/LINGO/';

export default defineConfig({
  base,
  plugins: [react()],
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 1200,
  },
});
