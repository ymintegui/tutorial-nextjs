import type { Metadata } from "next";
import { Fraunces, Work_Sans } from "next/font/google";
import Cabecera from "@/components/Cabecera";
import Pie from "@/components/Pie";
import BotonArriba from "@/components/BotonArriba";
import "./globals.css";

// next/font descarga las fuentes en el build y las sirve desde la propia web
const display = Fraunces({ variable: "--fuente-display", subsets: ["latin"] });
const texto = Work_Sans({ variable: "--fuente-texto", subsets: ["latin"] });

const nombre = process.env.NEXT_PUBLIC_NOMBRE_SITIO ?? "Gipuzkoa a pie";

export const metadata: Metadata = {
  title: { default: nombre, template: `%s · ${nombre}` },
  description: "Rutas cortas por Gipuzkoa y Tolosa. Aplicación de ejemplo hecha con Next.js.",
};

// El layout raíz envuelve todas las páginas: cabecera, contenido y pie
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${display.variable} ${texto.variable}`}>
      <body>
        <Cabecera nombre={nombre} />
        <main id="contenido">{children}</main>
        <Pie />
        <BotonArriba />
      </body>
    </html>
  );
}
