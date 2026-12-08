import type { APIRoute } from 'astro';
const designs=import.meta.glob('../../content/designs/*.json',{eager:true,import:'default'});
const paths=['/','/colecciones/','/a-medida/','/nuestra-esencia/','/inspiracion/','/contacto/','/preguntas-frecuentes/',...Object.values(designs).map((item:any)=>`/colecciones/${item.slug}/`)];
export const GET: APIRoute = ({ site }) => {
 const base=site || new URL('https://sakmis.com');
 const urls=paths.map(path=>`<url><loc>${new URL(path,base).href}</loc></url>`).join('');
 return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,{headers:{'Content-Type':'application/xml; charset=utf-8'}});
};
