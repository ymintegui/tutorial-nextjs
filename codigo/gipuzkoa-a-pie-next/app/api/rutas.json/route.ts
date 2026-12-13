import { obtenerFichas } from "@/lib/rutas";

// La carpeta se llama "rutas.json" para que el fichero generado tenga extensión .json
// Con output: "export", el GET se ejecuta una vez en el build y se guarda como fichero
export const dynamic = "force-static";

export function GET() {
  const rutas = obtenerFichas();
  return Response.json({ total: rutas.length, rutas });
}
