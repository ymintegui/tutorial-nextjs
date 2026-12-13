import type { Metadata } from "next";
import Link from "next/link";
import { obtenerEtiquetas } from "@/lib/rutas";

export const metadata: Metadata = { title: "Etiquetas" };

export default function PaginaEtiquetas() {
  const etiquetas = obtenerEtiquetas();
  return (
    <section className="contenedor bloque">
      <h1>Etiquetas</h1>
      <p className="entradilla">Cada etiqueta agrupa las rutas que comparten tema o lugar.</p>
      <ul className="nube">
        {etiquetas.map((e) => (
          <li key={e.nombre}>
            <Link href={`/etiquetas/${e.nombre}/`}>
              #{e.nombre} <span>{e.total}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
