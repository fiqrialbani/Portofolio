import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Relative base: works on Vercel (domain root) and GitHub Pages (/Portofolio/).
  base: './',
  plugins: [react()],
});