import type { APIRoute } from 'astro';
export const GET: APIRoute = ({site}) => new Response(`User-agent: *
Allow: /
Disallow: /admin/
Sitemap: ${new URL('/sitemap.xml',site||new URL('https://sakmis.com')).href}
`,{headers:{'Content-Type':'text/plain; charset=utf-8'}});
