// js/app.js

document.addEventListener("DOMContentLoaded", () => {
  const contenedor = document.getElementById("lista-proyectos");
  if (!contenedor) return;

  // Si no hay proyectos, mostramos mensaje
  if (typeof proyectos === "undefined" || proyectos.length === 0) {
    contenedor.innerHTML = `<p class="vacio">Aún no hay proyectos. ¡Vuelve pronto!</p>`;
    return;
  }

  // Ordenar por fecha (más recientes primero)
  const ordenados = [...proyectos].sort(
    (a, b) => new Date(b.fecha) - new Date(a.fecha)
  );

  // Construir tarjetas
  const fragmento = document.createDocumentFragment();

  ordenados.forEach((p) => {
    const card = document.createElement("article");
    card.className = "proyecto";

    // Chips de tecnologías
    const chips = (p.tecnologias || [])
      .map((t) => `<span class="chip">${t}</span>`)
      .join("");

    // Enlaces
    const linkRepo = p.enlace
      ? `<a href="${p.enlace}" target="_blank" rel="noopener" class="btn">Ver código</a>`
      : "";
    const linkDemo = p.demo
      ? `<a href="${p.demo}" target="_blank" rel="noopener" class="btn btn--ghost">Demo</a>`
      : "";

    // Fecha legible
    const fecha = p.fecha
      ? new Date(p.fecha).toLocaleDateString("es-ES", {
          year: "numeric",
          month: "long"
        })
      : "";

    card.innerHTML = `
      <div class="proyecto__header">
        <h3>${p.titulo}</h3>
        ${fecha ? `<time class="proyecto__fecha">${fecha}</time>` : ""}
      </div>
      <p>${p.descripcion}</p>
      <div class="proyecto__chips">${chips}</div>
      <div class="proyecto__acciones">
        ${linkRepo}
        ${linkDemo}
      </div>
    `;

    fragmento.appendChild(card);
  });

  contenedor.appendChild(fragmento);
});