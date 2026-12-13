import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { obtenerRutas, obtenerRuta, conBase, fechaLarga } from "@/lib/rutas";

type Props = { params: Promise<{ slug: string }> };

// Indica a Next.js qué páginas debe generar en el build (una por fichero .md)
export function generateStaticParams() {
  return obtenerRutas().map((r) => ({ slug: r.slug }));
}
export const dynamicParams = false; // cualquier otro slug devuelve 404

// Título y descripción propios para cada ruta (SEO)
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const ruta = obtenerRuta(slug);
  return ruta ? { title: ruta.titulo, description: ruta.resumen } : {};
}

export default async function PaginaRuta({ params }: Props) {
  const { slug } = await params;
  const ruta = obtenerRuta(slug);
  if (!ruta) notFound();

  return (
    <article className="ruta">
      <header className="contenedor ruta__cabecera">
        <Link href="/rutas/" className="volver">← Todas las rutas</Link>
        <p className="antetitulo">{ruta.zona} · {fechaLarga(ruta.fecha)}</p>
        <h1>{ruta.titulo}</h1>
        <p className="entradilla">{ruta.resumen}</p>
      </header>

      <figure className="contenedor ruta__foto">
        <div className="ruta__marco">
          <Image src={conBase(ruta.imagen)} alt={ruta.imagenAlt} fill priority sizes="(max-width: 1100px) 100vw, 1100px" />
        </div>
        <figcaption>
          Foto: <a href={ruta.fotoUrl}>{ruta.fotoAutor}</a> ({ruta.fotoLicencia}), Wikimedia Commons
        </figcaption>
      </figure>

      <div className="contenedor ruta__cuerpo">
        <aside className="ficha" aria-label="Ficha de la ruta">
          <dl>
            <dt>Distancia</dt><dd>{ruta.distancia}</dd>
            <dt>Tiempo</dt><dd>{ruta.tiempo}</dd>
            <dt>Dificultad</dt><dd>{ruta.dificultad}</dd>
            <dt>Inicio</dt><dd>{ruta.inicio}</dd>
          </dl>
          <ul className="etiquetas">
            {ruta.etiquetas.map((e) => (
              <li key={e}><Link href={`/etiquetas/${e}/`}>#{e}</Link></li>
            ))}
          </ul>
        </aside>
        {/* El HTML sale de nuestro propio Markdown, convertido en el build */}
        <div className="texto" dangerouslySetInnerHTML={{ __html: ruta.html }} />
      </div>
    </article>
  );
}
