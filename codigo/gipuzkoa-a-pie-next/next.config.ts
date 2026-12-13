import type { NextConfig } from "next";

// Si la web se publica en una subcarpeta (GitHub Pages), se indica aquí.
// En local se deja vacío y la aplicación funciona en http://localhost:3000
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export", // genera HTML estático en la carpeta /out
  basePath,
  trailingSlash: true, // /rutas/uzturre/index.html, útil en GitHub Pages
  images: { unoptimized: true }, // sin servidor de optimización de imágenes
  agentRules: false, // no crear AGENTS.md (instrucciones para asistentes de IA)
  experimental: { agentUpgrade: false },
};

export default nextConfig;
