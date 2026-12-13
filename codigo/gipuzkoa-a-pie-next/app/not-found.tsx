import Link from "next/link";

export default function NoEncontrada() {
  return (
    <section className="contenedor bloque texto">
      <h1>Ruta no encontrada</h1>
      <p>La página que buscas no existe o ha cambiado de dirección.</p>
      <p><Link href="/rutas/" className="boton">Ver todas las rutas</Link></p>
    </section>
  );
}
