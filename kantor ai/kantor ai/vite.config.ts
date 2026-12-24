import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base relatif: jalan di GitHub Pages (subfolder) maupun Vercel.
export default defineConfig({ base: './', plugins: [react()] });
