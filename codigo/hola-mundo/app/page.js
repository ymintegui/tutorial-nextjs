export default function Pagina() {
  const hoy = new Date().toLocaleDateString("es-ES", { dateStyle: "full" });
  return (
    <main>
      <h1>Hola Mundo desde Next.js</h1>
      <p>Página generada el {hoy}.</p>
    </main>
  );
}
