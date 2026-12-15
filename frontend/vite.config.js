import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Puerto 3000: es el origen que el backend ya permite por CORS
// (config/env.js -> CORS_ORIGIN por defecto http://localhost:3000).
export default defineConfig({
    plugins: [react()],
    server: { port: 3000, strictPort: true },
    preview: { port: 3000, strictPort: true }
});
