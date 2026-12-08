import { defineConfig } from 'astro/config';
// Verificar dominio de publicación antes del lanzamiento.
export default defineConfig({ output: 'static', site: process.env.PUBLIC_SITE_URL || 'https://sakmis.com' });
