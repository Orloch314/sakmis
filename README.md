# SAKMIS — sitio Astro + Decap CMS

Sitio web en español para **SAKMIS — Majestuosa de alma, libre por naturaleza.**

## Ejecutar localmente

```bash
npm install
npm run dev
```

Abrir `http://localhost:4321`. Para compilar: `npm run build`. Salida estática en `dist/`.

## Páginas

- `/` Inicio
- `/colecciones/` y `/colecciones/[slug]/`
- `/a-medida/`
- `/nuestra-esencia/`
- `/inspiracion/`
- `/contacto/`
- `/admin/` Decap CMS

## Administración

1. Crear repositorio privado GitHub y subir este proyecto.
2. Configurar una aplicación OAuth GitHub y un servicio de autenticación compatible con Decap.
3. Sustituir `REEMPLAZAR_*` y el `base_url` en `public/admin/config.yml`.
4. Conectar el repositorio a Cloudflare Pages: comando de compilación `npm run build`, directorio `dist`.
5. Configurar dominio y reemplazar `site` en `astro.config.mjs`.
6. Introducir URLs sociales y WhatsApp en `/admin/` después de activar la autenticación.
7. Cambiar fotografías conceptuales por fotos reales y comprobar los derechos de uso.

**Atención:** el panel Decap no autenticará hasta configurar OAuth; las imágenes actuales son de demostración. No hay citas automáticas, ecommerce ni publicación social automatizada en esta versión. Con una cuenta compartida es importante activar MFA y evitar edición simultánea.

### Pendientes para lanzamiento
- Autenticación OAuth GitHub y permisos
- Dominio real y configuración DNS
- Fotografías y contenido comercial reales
- WhatsApp y perfiles reales Instagram / TikTok
- Textos legales/política de privacidad según tratamientos reales
- Revisión y pruebas de accesibilidad, dispositivos y despliegue

## Diseño
Paleta: vino oscuro `#49091e`, vino profundo `#2d0714`, oro `#c99d57`, crema `#f9f3ec`. El logotipo burdeos descartado no se ha utilizado: se usa únicamente la silueta original de la leona dorada, extraída del logo anterior, con la palabra SAKMIS tipográfica.


## SEO + GEO — revisión 2026-12-07

- Email oficial: `atelier@sakmis.com` en `content/site.json`, visible en Contacto y pie de página.
- Metadata por ruta: títulos, descripciones, canonical, robots, Open Graph, Twitter Card, idioma `es-PY`.
- JSON-LD generado en el layout: `Organization`, `WebSite`, `WebPage`, `BreadcrumbList`; `CreativeWork` para referencias conceptuales y `FAQPage` con respuestas visibles. **No** declarar productos en venta, dirección, reseñas, horarios ni precios no confirmados.
- `/sitemap.xml` se genera con todas las rutas y diseños, `/robots.txt` enlaza al sitemap y excluye `/admin/`.
- Nueva página de preguntas frecuentes con contenido comprobable y editable en código; campos SEO de inicio y medios sociales editables en Decap.
- `astro.config.mjs` usa `PUBLIC_SITE_URL` o `https://sakmis.com` como **supuesto**. Confirmar si `sakmis.com` es el dominio web y establecer `PUBLIC_SITE_URL` antes del build. El email en sakmis.com no prueba que el dominio web vaya a usarse.
- Imágenes del proyecto: **conceptuales**. Reemplazar con fotos reales autorizadas, textos originales, perfiles sociales confirmados y atributos alt relevantes antes de publicar.
- No se hizo auditoría Lighthouse ni indexación real: ejecutar `npm install && npm run build`, inspeccionar `/dist/sitemap.xml`, `/dist/robots.txt`, revisar Rich Results Test y Google Search Console tras publicar.
- No publicar un acceso `/admin/` sin configurar OAuth GitHub con credenciales de servidor seguras.
