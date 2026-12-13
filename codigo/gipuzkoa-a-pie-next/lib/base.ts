// Utilidades que pueden usarse tanto en el servidor como en el navegador.
// (No importan "fs", por eso un Client Component puede usarlas sin error.)

// Antepone el basePath a las rutas de /public cuando la web
// se publica en una subcarpeta (por ejemplo, GitHub Pages).
export function conBase(ruta: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${ruta}`;
}
