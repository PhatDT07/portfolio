import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Relative base ensures seamless deployment to both GitHub Pages subpaths
  // (e.g. https://phatdt07.github.io/portfolio/) and root custom domains.
  base: './',
  plugins: [react(), tailwindcss()],
});

