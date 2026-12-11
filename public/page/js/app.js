// js/app.js

document.addEventListener("DOMContentLoaded", async () => {
  const contenedor = document.getElementById("lista-proyectos");
  if (!contenedor) return;

  try {
    // 1. Cargamos los datos desde el JSON que gestiona Decap CMS
    const respuesta = await fetch("datos/proyectos.json");
    
    // Si el archivo no existe o hay error, lanzamos excepción para ir al catch
    if (!respuesta.ok) throw new Error("No se pudo cargar el JSON");

    const data = await respuesta.json();
    const proyectos = data.proyectos || [];

    // 2. Si está vacío, mostramos mensaje
    if (proyectos.length === 0) {
      contenedor.innerHTML = `<p class="vacio">Aún no hay proyectos. ¡Vuelve pronto!</p>`;
      return;
    }

    // 3. Ordenar por fecha (más recientes primero)
    const ordenados = [...proyectos].sort(
      (a, b) => new Date(b.fecha) - new Date(a.fecha)
    );

    const fragmento = document.createDocumentFragment();

    // 4. Renderizar cada proyecto
    ordenados.forEach((p) => {
      // Ahora es un <article> en lugar de <a>, porque no hay link a GitHub
      const card = document.createElement("article");
      card.className = "proyecto";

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
        </div>
      `;

      fragmento.appendChild(card);
    });

    contenedor.appendChild(fragmento);

  } catch (error) {
    // Si el JSON no existe todavía (porque no has creado ningún proyecto aún)
    console.warn("Aviso:", error.message);
    contenedor.innerHTML = `<p class="vacio">Aún no hay proyectos. ¡Vuelve pronto!</p>`;
  }
});