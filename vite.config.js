import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    base: '/porto_ercode/', // Base path for GitHub Pages
    plugins: [
        tailwindcss(),
    ],
});
