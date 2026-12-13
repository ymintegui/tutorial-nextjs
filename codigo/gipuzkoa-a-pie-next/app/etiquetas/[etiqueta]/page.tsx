import type { Metadata } from "next";
import Link from "next/link";
import TarjetaRuta from "@/components/TarjetaRuta";
import { obtenerRutas, obtenerEtiquetas } from "@/lib/rutas";

type Props = { params: Promise<{ etiqueta: string }> };

export function generateStaticParams() {
  return obtenerEtiquetas().map((e) => ({ etiqueta: e.nombre }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { etiqueta } = await params;
  return { title: `#${etiqueta}` };
}

export default async function PaginaEtiqueta({ params }: Props) {
  const { etiqueta } = await params;
  const rutas = obtenerRutas().filter((r) => r.etiquetas.includes(etiqueta));
  return (
    <section className="contenedor bloque">
      <Link href="/etiquetas/" className="volver">← Todas las etiquetas</Link>
      <h1>#{etiqueta}</h1>
      <p className="entradilla">{rutas.length} {rutas.length === 1 ? "ruta" : "rutas"} con esta etiqueta.</p>
      <div className="rejilla">
        {rutas.map((r) => <TarjetaRuta key={r.slug} ruta={r} />)}
      </div>
    </section>
  );
}
