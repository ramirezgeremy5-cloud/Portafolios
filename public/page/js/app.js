// js/app.js

document.addEventListener("DOMContentLoaded", () => {
  const contenedor = document.getElementById("lista-proyectos");
  if (!contenedor) return;

  if (typeof proyectos === "undefined" || proyectos.length === 0) {
    contenedor.innerHTML = `<p class="vacio">Aún no hay proyectos. ¡Vuelve pronto!</p>`;
    return;
  }

  // Ordenar por fecha (más recientes primero)
  const ordenados = [...proyectos].sort(
    (a, b) => new Date(b.fecha) - new Date(a.fecha)
  );

  const fragmento = document.createDocumentFragment();

  ordenados.forEach((p) => {
    // Toda la tarjeta es un <a> que va a GitHub
    const card = document.createElement("a");
    card.className = "proyecto";
    card.href = p.github;
    card.target = "_blank";
    card.rel = "noopener";
    card.setAttribute("aria-label", `Ver ${p.titulo} en GitHub`);

    const chips = (p.tecnologias || [])
      .map((t) => `<span class="chip">${t}</span>`)
      .join("");

    const fecha = p.fecha
      ? new Date(p.fecha).toLocaleDateString("es-ES", {
          year: "numeric",
          month: "long"
        })
      : "";

    card.innerHTML = `
      <div class="proyecto__imagen">
        <img src="${p.imagen}" alt="Captura de ${p.titulo}" loading="lazy">
      </div>
      <div class="proyecto__contenido">
        <div class="proyecto__header">
          <h3>${p.titulo}</h3>
          ${fecha ? `<time class="proyecto__fecha">${fecha}</time>` : ""}
        </div>
        <p>${p.descripcion}</p>
        <div class="proyecto__chips">${chips}</div>
        <span class="proyecto__link">Ver en GitHub →</span>
      </div>
    `;

    fragmento.appendChild(card);
  });

  contenedor.appendChild(fragmento);
});