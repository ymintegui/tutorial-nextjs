import type { Metadata } from "next";
import FiltroRutas from "@/components/FiltroRutas";
import { obtenerFichas } from "@/lib/rutas";

export const metadata: Metadata = { title: "Rutas" };

export default function PaginaRutas() {
  // El servidor prepara los datos y se los pasa al componente de cliente
  const rutas = obtenerFichas();
  return (
    <section className="contenedor bloque">
      <h1>Todas las rutas</h1>
      <p className="entradilla">Filtra por dificultad o busca por lugar.</p>
      <FiltroRutas rutas={rutas} />
    </section>
  );
}
