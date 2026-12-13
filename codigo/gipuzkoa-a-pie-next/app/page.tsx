import Link from "next/link";
import TarjetaRuta from "@/components/TarjetaRuta";
import { obtenerRutas, conBase } from "@/lib/rutas";

// Server Component: se ejecuta en el servidor (o en el build) y lee los ficheros
export default function Inicio() {
  const rutas = obtenerRutas();
  const recientes = rutas.slice(0, 3);
  const destacada = rutas.find((r) => r.slug === "tolosa-mercado") ?? rutas[0];

  return (
    <>
      <section className="portada" style={{ backgroundImage: `url(${conBase(destacada.imagen)})` }}>
        <div className="contenedor portada__texto">
          <p className="antetitulo">Rutas cortas · Gipuzkoa y Tolosa</p>
          <h1>Gipuzkoa a pie</h1>
          <p>
            {rutas.length} paseos por la costa y el interior que se hacen en pocas horas y sin material
            especial. Ahora, construidos con Next.js.
          </p>
          <Link href="/rutas/" className="boton">
            Ver todas las rutas
          </Link>
        </div>
      </section>

      <section className="contenedor bloque">
        <h2>Últimas rutas</h2>
        <div className="rejilla">
          {recientes.map((r) => (
            <TarjetaRuta key={r.slug} ruta={r} />
          ))}
        </div>
      </section>
    </>
  );
}
