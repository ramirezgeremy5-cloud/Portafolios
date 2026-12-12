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
    ordenados.forEach((p, index) => {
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

      // Tomamos la primera imagen de la galería para la portada de la tarjeta
      const imagenPortada = p.galeria && p.galeria.length > 0 ? p.galeria[0].imagen : "";
      const totalImagenes = p.galeria ? p.galeria.length : 0;
      
      // Si hay más de 1 imagen, mostramos un badge con cuántas más hay
      const badge = totalImagenes > 1 ? `<span class="proyecto__badge">+${totalImagenes - 1} fotos</span>` : "";

      card.innerHTML = `
        <div class="proyecto__imagen" onclick="abrirGaleria(${index})">
          <img src="${imagenPortada}" alt="Portada de ${p.titulo}" loading="lazy">
          ${badge}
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

      // Guardamos los datos de la galería en el objeto global para que el modal los lea
      window[`galeria_${index}`] = p.galeria || [];
      fragmento.appendChild(card);
    });

    contenedor.appendChild(fragmento);

  } catch (error) {
    // Si el JSON no existe todavía (porque no has creado ningún proyecto aún)
    console.warn("Aviso:", error.message);
    contenedor.innerHTML = `<p class="vacio">Aún no hay proyectos. ¡Vuelve pronto!</p>`;
  }
});

// --- LÓGICA DEL MODAL DE GALERÍA ---
let galeriaActual = [];
let indiceActual = 0;

window.abrirGaleria = (proyectoIndex) => {
  galeriaActual = window[`galeria_${proyectoIndex}`];
  if (!galeriaActual || galeriaActual.length === 0) return;
  
  indiceActual = 0;
  actualizarModal();
  document.getElementById("modal-galeria").style.display = "flex";
};

function actualizarModal() {
  const img = document.getElementById("modal-imagen");
  const desc = document.getElementById("modal-descripcion");
  const contador = document.getElementById("modal-contador");
  
  const item = galeriaActual[indiceActual];
  img.src = item.imagen;
  desc.textContent = item.descripcion_imagen || "";
  contador.textContent = `${indiceActual + 1} / ${galeriaActual.length}`;
}

document.getElementById("modal-cerrar").onclick = () => {
  document.getElementById("modal-galeria").style.display = "none";
};

document.getElementById("modal-prev").onclick = () => {
  if (indiceActual > 0) {
    indiceActual--;
    actualizarModal();
  }
};

document.getElementById("modal-next").onclick = () => {
  if (indiceActual < galeriaActual.length - 1) {
    indiceActual++;
    actualizarModal();
  }
};

// Cerrar al hacer clic fuera de la imagen
window.onclick = (event) => {
  const modal = document.getElementById("modal-galeria");
  if (event.target === modal) {
    modal.style.display = "none";
  }
};