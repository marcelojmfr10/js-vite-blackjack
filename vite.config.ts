import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
    base: '/js-vite-blackjack/',
    plugins: [react()],
    build: {
        // GitHub Pages publica esta carpeta; cada build la vacía
        outDir: 'docs',
    },
    test: {
        // En Windows, los demás pools fallan si la terminal abre el proyecto
        // con la unidad en minúscula (c:\ en lugar de C:\)
        pool: 'vmThreads',
    },
});
