# Gipuzkoa a pie · Next.js

Aplicación de ejemplo del tutorial «Next.js paso a paso» (Desarrollo de Aplicaciones en Red, UNIR).
Reconstruye con Next.js 16.5.1 el blog de rutas «Gipuzkoa a pie» de la Actividad 1.

## Requisitos

- Node.js 20.9 o superior (probado con 20.20.2) y npm.

## Uso

```bash
npm install          # instala las dependencias
cp .env.example .env.local
npm run dev          # http://localhost:3000
npm run lint         # revisa el código
npm run build        # genera la web estática en out/
npm run preview      # sirve out/ para probarla
```

Para publicar en GitHub Pages dentro de una subcarpeta:

```bash
NEXT_PUBLIC_BASE_PATH=/tutorial-nextjs/demo npm run build
```

## Estructura

- `app/`: páginas, layout y Route Handler (`api/rutas.json`).
- `components/`: Cabecera, Pie, TarjetaRuta, FiltroRutas y BotonArriba.
- `contenido/`: las seis rutas en Markdown.
- `lib/`: lectura de datos (`rutas.ts`) y utilidades comunes (`base.ts`).
- `public/img/`: fotografías de Wikimedia Commons (licencias CC, autoría en cada ruta).
