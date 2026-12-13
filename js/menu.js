/* ==========================================================
   Tutorial de Next.js · Componentes comunes
   Este fichero es el único sitio donde está la lista de páginas.
   A partir de ella se construyen, en todas las páginas:
   - el menú lateral y la barra del móvil
   - los enlaces «anterior / siguiente»
   - las tarjetas del índice de la portada
   Además añade el botón de volver arriba, la barra de progreso,
   los botones de copiar código, las anclas de los títulos y el
   cambio de tema claro / oscuro.
   ========================================================== */

const PAGINAS = [
  { grupo: "Empezar", archivo: "index.html", num: "", titulo: "Presentación", desc: "Qué vas a aprender y cómo está organizado." },
  { grupo: "Empezar", archivo: "justificacion.html", num: "1", titulo: "Justificación", desc: "Para qué sirve Next.js, dónde se usa y qué hay que saber antes." },
  { grupo: "Empezar", archivo: "instalacion.html", num: "2", titulo: "Instalación", desc: "Node.js, versiones, rutas, variables de entorno y bases de datos." },
  { grupo: "Empezar", archivo: "hola-mundo.html", num: "3", titulo: "Primeros pasos: Hola Mundo", desc: "La aplicación más pequeña posible, montada a mano." },
  { grupo: "Utilización", archivo: "aplicacion-base.html", num: "4", titulo: "Crear la aplicación base", desc: "create-next-app, estructura del proyecto y cómo ver el resultado." },
  { grupo: "Funcionamiento", archivo: "rutas.html", num: "5.1", titulo: "Páginas, rutas y layouts", desc: "Cómo convierte Next.js las carpetas en direcciones web." },
  { grupo: "Funcionamiento", archivo: "componentes.html", num: "5.2", titulo: "Servidor y cliente", desc: "Server Components, Client Components y la frontera entre ambos." },
  { grupo: "Funcionamiento", archivo: "ficheros.html", num: "5.3", titulo: "Editar y referenciar ficheros", desc: "Recarga en caliente, imports, public/ y Route Handlers." },
  { grupo: "Aplicación de ejemplo", archivo: "ejemplo.html", num: "6", titulo: "Gipuzkoa a pie en Next.js", desc: "Construcción paso a paso de la aplicación completa." },
  { grupo: "Aplicación de ejemplo", archivo: "publicacion.html", num: "7", titulo: "Compilar y publicar", desc: "Exportación estática y publicación en GitHub Pages." },
  { grupo: "Aplicación de ejemplo", archivo: "errores.html", num: "8", titulo: "Errores frecuentes", desc: "Fallos reales que aparecieron al hacer el tutorial y su solución." },
  { grupo: "Cierre", archivo: "conclusiones.html", num: "9", titulo: "Conclusiones", desc: "Qué aporta Next.js frente a Jekyll y cuándo conviene usarlo." },
  { grupo: "Cierre", archivo: "referencias.html", num: "", titulo: "Referencias", desc: "Documentación y fuentes consultadas." },
  { grupo: "Cierre", archivo: "sobre.html", num: "", titulo: "Sobre este tutorial", desc: "Decisiones de diseño, recursos y uso de la IA." },
];

const LOGO = '<svg width="34" height="34" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#0e7466"/><path d="M18 46V18h6l16 20V18h6v28h-6L24 26v20z" fill="#fff"/></svg>';

function paginaActual() {
  const nombre = location.pathname.split("/").pop();
  return nombre === "" ? "index.html" : nombre;
}

function crearMarca() {
  return `<a class="marca" href="index.html">${LOGO}<span><strong>Next.js paso a paso</strong><small>Tutorial · Desarrollo de Aplicaciones en Red</small></span></a>`;
}

// Menú lateral agrupado
function crearMenu(actual) {
  let html = crearMarca();
  let grupo = "";
  for (const p of PAGINAS) {
    if (p.grupo !== grupo) {
      if (grupo) html += "</ul>";
      html += `<p class="menu-grupo">${p.grupo}</p><ul class="menu">`;
      grupo = p.grupo;
    }
    const marca = p.archivo === actual ? ' aria-current="page"' : "";
    html += `<li><a href="${p.archivo}"${marca}><span class="num">${p.num}</span><span>${p.titulo}</span></a></li>`;
  }
  html += "</ul>";
  html += '<div class="lateral__pie"><button type="button" class="boton-tema" id="boton-tema">Tema oscuro</button></div>';
  return html;
}

// Enlaces anterior / siguiente
function crearPaginacion(actual) {
  const i = PAGINAS.findIndex((p) => p.archivo === actual);
  if (i === -1) return "";
  const ant = PAGINAS[i - 1];
  const sig = PAGINAS[i + 1];
  let html = "";
  if (ant) html += `<a class="anterior" href="${ant.archivo}"><small>← Anterior</small><strong>${ant.num ? ant.num + ". " : ""}${ant.titulo}</strong></a>`;
  if (sig) html += `<a class="siguiente" href="${sig.archivo}"><small>Siguiente →</small><strong>${sig.num ? sig.num + ". " : ""}${sig.titulo}</strong></a>`;
  return html;
}

// Tarjetas del índice (solo en la portada)
function crearTarjetas() {
  return PAGINAS.filter((p) => p.archivo !== "index.html")
    .map((p) => `<li><a href="${p.archivo}"><span class="num">${p.num || "·"}</span><strong>${p.titulo}</strong><span class="desc">${p.desc}</span></a></li>`)
    .join("");
}

function iniciarTema() {
  const boton = document.getElementById("boton-tema");
  const aplicar = (tema) => {
    document.documentElement.dataset.tema = tema;
    if (boton) boton.textContent = tema === "oscuro" ? "Tema claro" : "Tema oscuro";
  };
  let guardado = null;
  try { guardado = localStorage.getItem("tema"); } catch (e) { /* sin almacenamiento */ }
  aplicar(guardado || (matchMedia("(prefers-color-scheme: dark)").matches ? "oscuro" : "claro"));
  if (boton) boton.addEventListener("click", () => {
    const nuevo = document.documentElement.dataset.tema === "oscuro" ? "claro" : "oscuro";
    aplicar(nuevo);
    try { localStorage.setItem("tema", nuevo); } catch (e) { /* sin almacenamiento */ }
  });
}

function iniciarMenuMovil(lateral) {
  const barra = document.createElement("div");
  barra.className = "barra-movil";
  barra.innerHTML = crearMarca() + '<button type="button" class="boton-menu" aria-expanded="false" aria-controls="menu-lateral">Menú</button>';
  document.body.prepend(barra);
  const boton = barra.querySelector(".boton-menu");
  let velo = null;
  const cerrar = () => { lateral.classList.remove("abierto"); boton.setAttribute("aria-expanded", "false"); if (velo) { velo.remove(); velo = null; } };
  boton.addEventListener("click", () => {
    if (lateral.classList.contains("abierto")) return cerrar();
    lateral.classList.add("abierto");
    boton.setAttribute("aria-expanded", "true");
    velo = document.createElement("div");
    velo.className = "velo";
    velo.addEventListener("click", cerrar);
    document.body.append(velo);
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") cerrar(); });
}

function iniciarArriba() {
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "arriba";
  boton.setAttribute("aria-label", "Volver arriba");
  boton.textContent = "↑";
  boton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  document.body.append(boton);
  const progreso = document.createElement("div");
  progreso.className = "barra-progreso";
  document.body.append(progreso);
  const actualizar = () => {
    const total = document.documentElement.scrollHeight - innerHeight;
    progreso.style.width = total > 0 ? (scrollY / total) * 100 + "%" : "0";
    boton.classList.toggle("visible", scrollY > 500);
  };
  addEventListener("scroll", actualizar, { passive: true });
  actualizar();
}

function iniciarCopiar() {
  document.querySelectorAll(".codigo").forEach((bloque) => {
    const cabecera = bloque.querySelector(".codigo__cabecera");
    const pre = bloque.querySelector("pre");
    if (!cabecera || !pre) return;
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "boton-copiar";
    boton.textContent = "Copiar";
    boton.addEventListener("click", async () => {
      // En los bloques de terminal solo se copian las órdenes, sin el símbolo $
      const lineas = bloque.classList.contains("codigo--terminal")
        ? [...pre.querySelectorAll(".orden")].map((o) => o.textContent)
        : [pre.innerText];
      try {
        await navigator.clipboard.writeText(lineas.join("\n"));
        boton.textContent = "Copiado";
      } catch (e) {
        boton.textContent = "Selecciona y copia";
      }
      setTimeout(() => (boton.textContent = "Copiar"), 1800);
    });
    cabecera.append(boton);
  });
}

function iniciarAnclas() {
  document.querySelectorAll(".contenido h2[id], .contenido h3[id]").forEach((h) => {
    const a = document.createElement("a");
    a.className = "ancla";
    a.href = "#" + h.id;
    a.setAttribute("aria-label", "Enlace a esta sección");
    a.textContent = "#";
    h.append(a);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const actual = paginaActual();
  const lateral = document.getElementById("menu-lateral");
  if (lateral) { lateral.innerHTML = crearMenu(actual); iniciarMenuMovil(lateral); }
  const paginacion = document.getElementById("paginacion");
  if (paginacion) paginacion.innerHTML = crearPaginacion(actual);
  const tarjetas = document.getElementById("indice-tarjetas");
  if (tarjetas) tarjetas.innerHTML = crearTarjetas();
  iniciarTema();
  iniciarArriba();
  iniciarCopiar();
  iniciarAnclas();
});
