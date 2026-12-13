import Link from "next/link";
import Image from "next/image";
import { conBase } from "@/lib/base";

const enlaces = [
  { href: "/", texto: "Inicio" },
  { href: "/rutas/", texto: "Rutas" },
  { href: "/etiquetas/", texto: "Etiquetas" },
  { href: "/sobre/", texto: "Sobre la app" },
];

export default function Cabecera({ nombre }: { nombre: string }) {
  return (
    <header className="cabecera">
      <div className="contenedor cabecera__fila">
        <Link href="/" className="marca">
          <Image src={conBase("/img/icono.svg")} alt="" width={36} height={36} />
          <span>{nombre}</span>
        </Link>
        <nav aria-label="Principal">
          <ul className="menu">
            {enlaces.map((e) => (
              <li key={e.href}>
                <Link href={e.href}>{e.texto}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
