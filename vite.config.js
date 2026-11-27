import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Rutas relativas: los recursos funcionan en Netlify y dentro del APK.
export default defineConfig({ plugins: [react()], base: './' });
