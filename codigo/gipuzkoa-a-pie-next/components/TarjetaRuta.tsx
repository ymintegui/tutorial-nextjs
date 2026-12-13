import Link from "next/link";
import Image from "next/image";
import { conBase } from "@/lib/base";
import type { Ruta } from "@/lib/rutas"; // solo el tipo: no arrastra "fs" al navegador

// Recibe solo los datos que necesita para no enviar el HTML completo al cliente
export type DatosTarjeta = Pick<
  Ruta,
  "slug" | "titulo" | "resumen" | "zona" | "imagen" | "imagenAlt" | "distancia" | "tiempo" | "dificultad"
>;

export default function TarjetaRuta({ ruta }: { ruta: DatosTarjeta }) {
  return (
    <article className="tarjeta">
      <Link href={`/rutas/${ruta.slug}/`} className="tarjeta__enlace">
        <div className="tarjeta__foto">
          <Image src={conBase(ruta.imagen)} alt={ruta.imagenAlt} fill sizes="(max-width: 700px) 100vw, 33vw" />
          <span className={`nivel nivel--${ruta.dificultad.toLowerCase()}`}>{ruta.dificultad}</span>
        </div>
        <div className="tarjeta__cuerpo">
          <p className="tarjeta__zona">{ruta.zona}</p>
          <h3>{ruta.titulo}</h3>
          <p>{ruta.resumen}</p>
          <p className="tarjeta__datos">
            {ruta.distancia} · {ruta.tiempo}
          </p>
        </div>
      </Link>
    </article>
  );
}
