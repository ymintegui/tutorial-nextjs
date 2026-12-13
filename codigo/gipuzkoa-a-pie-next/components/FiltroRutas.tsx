"use client"; // se ejecuta en el navegador porque reacciona a lo que escribe el usuario

import { useState } from "react";
import TarjetaRuta, { type DatosTarjeta } from "./TarjetaRuta";

const niveles = ["Todas", "Baja", "Media"] as const;

export default function FiltroRutas({ rutas }: { rutas: DatosTarjeta[] }) {
  const [texto, setTexto] = useState("");
  const [nivel, setNivel] = useState<(typeof niveles)[number]>("Todas");

  const busqueda = texto.trim().toLowerCase();
  const visibles = rutas.filter(
    (r) =>
      (nivel === "Todas" || r.dificultad === nivel) &&
      (busqueda === "" || `${r.titulo} ${r.zona} ${r.resumen}`.toLowerCase().includes(busqueda)),
  );

  return (
    <>
      <div className="filtro" role="search">
        <label>
          Buscar
          <input
            type="search"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Tolosa, acantilados, mercado…"
          />
        </label>
        <fieldset>
          <legend>Dificultad</legend>
          {niveles.map((n) => (
            <button
              key={n}
              type="button"
              className={n === nivel ? "chip chip--activo" : "chip"}
              aria-pressed={n === nivel}
              onClick={() => setNivel(n)}
            >
              {n}
            </button>
          ))}
        </fieldset>
      </div>
      <p className="contador" aria-live="polite">
        {visibles.length} {visibles.length === 1 ? "ruta" : "rutas"}
      </p>
      <div className="rejilla">
        {visibles.map((r) => (
          <TarjetaRuta key={r.slug} ruta={r} />
        ))}
      </div>
      {visibles.length === 0 && <p className="vacio">No hay rutas con ese criterio.</p>}
    </>
  );
}
