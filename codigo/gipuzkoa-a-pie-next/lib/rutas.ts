// Capa de datos de la aplicación.
// Lee los ficheros Markdown de /contenido en el servidor (durante el build)
// y los convierte en objetos que usan las páginas.
import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
export { conBase } from "./base";

export type Ruta = {
  slug: string;
  titulo: string;
  resumen: string;
  fecha: string;
  zona: string;
  imagen: string;
  imagenAlt: string;
  fotoAutor: string;
  fotoLicencia: string;
  fotoUrl: string;
  distancia: string;
  tiempo: string;
  dificultad: "Baja" | "Media" | "Alta";
  inicio: string;
  etiquetas: string[];
  html: string;
};

const CARPETA = path.join(process.cwd(), "contenido");

// Separa la cabecera YAML sencilla (clave: "valor") del cuerpo Markdown.
function leerCabecera(texto: string) {
  const partes = texto.split(/^---\s*$/m);
  const cabecera = partes[1] ?? "";
  const cuerpo = partes.slice(2).join("---");
  const datos: Record<string, string | string[]> = {};
  for (const linea of cabecera.split("\n")) {
    const i = linea.indexOf(":");
    if (i === -1) continue;
    const clave = linea.slice(0, i).trim();
    let valor = linea.slice(i + 1).trim();
    if (valor.startsWith("[")) {
      datos[clave] = valor.slice(1, -1).split(",").map((v) => v.trim());
    } else {
      valor = valor.replace(/^"|"$/g, "");
      datos[clave] = valor;
    }
  }
  return { datos, cuerpo };
}

function convertir(fichero: string): Ruta {
  const texto = fs.readFileSync(path.join(CARPETA, fichero), "utf8");
  const { datos, cuerpo } = leerCabecera(texto);
  const d = datos as Record<string, string>;
  return {
    slug: fichero.replace(/\.md$/, ""),
    titulo: d.title,
    resumen: d.resumen,
    fecha: d.fecha,
    zona: d.zona,
    imagen: d.imagen,
    imagenAlt: d.imagen_alt,
    fotoAutor: d.foto_autor,
    fotoLicencia: d.foto_licencia,
    fotoUrl: d.foto_url,
    distancia: d.distancia,
    tiempo: d.tiempo,
    dificultad: d.dificultad as Ruta["dificultad"],
    inicio: d.inicio,
    etiquetas: (datos.tags as string[]) ?? [],
    html: marked.parse(cuerpo, { async: false }) as string,
  };
}

// Todas las rutas, de la más reciente a la más antigua.
export function obtenerRutas(): Ruta[] {
  return fs
    .readdirSync(CARPETA)
    .filter((f) => f.endsWith(".md"))
    .map(convertir)
    .sort((a, b) => b.fecha.localeCompare(a.fecha));
}

// Igual que obtenerRutas, pero sin el HTML del cuerpo (menos datos que enviar).
export function obtenerFichas(): Omit<Ruta, "html">[] {
  return obtenerRutas().map((r) => {
    const ficha: Partial<Ruta> = { ...r };
    delete ficha.html;
    return ficha as Omit<Ruta, "html">;
  });
}

export function obtenerRuta(slug: string): Ruta | undefined {
  return obtenerRutas().find((r) => r.slug === slug);
}

export function obtenerEtiquetas(): { nombre: string; total: number }[] {
  const cuenta = new Map<string, number>();
  for (const r of obtenerRutas()) {
    for (const e of r.etiquetas) cuenta.set(e, (cuenta.get(e) ?? 0) + 1);
  }
  return [...cuenta.entries()]
    .map(([nombre, total]) => ({ nombre, total }))
    .sort((a, b) => a.nombre.localeCompare(b.nombre));
}

export function fechaLarga(iso: string): string {
  return new Date(iso + "T12:00:00").toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
