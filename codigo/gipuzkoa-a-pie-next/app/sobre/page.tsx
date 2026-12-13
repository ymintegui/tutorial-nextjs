import type { Metadata } from "next";
import { obtenerRutas, conBase } from "@/lib/rutas";

export const metadata: Metadata = { title: "Sobre la app" };

export default function Sobre() {
  const total = obtenerRutas().length;
  return (
    <section className="contenedor bloque texto">
      <h1>Sobre la aplicación</h1>
      <p>
        Esta aplicación es el ejemplo completo del tutorial de Next.js. Reutiliza los textos y las
        fotografías del blog «Gipuzkoa a pie», creado con Jekyll en la Actividad 1, para comparar las dos
        formas de trabajar.
      </p>
      <h2>Qué muestra de Next.js</h2>
      <ul>
        <li><strong>Enrutado por carpetas</strong> (App Router): cada carpeta de <code>app/</code> es una dirección.</li>
        <li><strong>Rutas dinámicas</strong> con <code>[slug]</code> y <code>generateStaticParams</code>: {total} páginas generadas a partir de {total} ficheros Markdown.</li>
        <li><strong>Server Components</strong> que leen ficheros con <code>fs</code> y <strong>Client Components</strong> con estado (buscador y botón de volver arriba).</li>
        <li><strong>Route Handler</strong> en <code>app/api/rutas.json/route.ts</code>, que devuelve las rutas en JSON: <a href={conBase("/api/rutas.json")}>ver JSON</a>.</li>
        <li><strong>Variables de entorno</strong>: el nombre del sitio sale de <code>NEXT_PUBLIC_NOMBRE_SITIO</code> = «{process.env.NEXT_PUBLIC_NOMBRE_SITIO ?? "sin definir"}».</li>
        <li><strong>Exportación estática</strong> (<code>output: &quot;export&quot;</code>) para publicar en GitHub Pages.</li>
      </ul>
    </section>
  );
}
