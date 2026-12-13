// js/app.js

document.addEventListener("DOMContentLoaded", async () => {
  const contenedor = document.getElementById("lista-proyectos");
  const avatarImg = document.getElementById("avatar-perfil");
  const bioTexto = document.getElementById("bio-perfil");

  // ==========================================
  // 1. CARGAR PERFIL (Avatar, Bio y Redes)
  // ==========================================
  try {
    const resPerfil = await fetch("datos/perfil.json");
    if (resPerfil.ok) {
      const perfil = await resPerfil.json();
      
      if (perfil.avatar && avatarImg) {
        avatarImg.src = perfil.avatar;
      }

      if (perfil.bio && bioTexto) {
        bioTexto.textContent = perfil.bio;
      }

      // --- NUEVO: Actualizar Gmail ---
      const linkGmail = document.getElementById("link-gmail");
      if (perfil.gmail && linkGmail) {
        linkGmail.href = `mailto:${perfil.gmail}`;
      }

      // --- NUEVO: Actualizar GitHub ---
      const linkGithub = document.getElementById("link-github");
      if (perfil.github && linkGithub) {
        linkGithub.href = `https://github.com/${perfil.github.replace('@', '')}`;
      }

      // Actualizar Instagram
      const linkInstagram = document.getElementById("link-instagram");
      if (perfil.instagram && linkInstagram) {
        linkInstagram.href = `https://instagram.com/${perfil.instagram.replace('@', '')}`;
        linkInstagram.style.display = "flex";
      }

      // Actualizar YouTube
      const linkYoutube = document.getElementById("link-youtube");
      if (perfil.youtube && linkYoutube) {
        linkYoutube.href = `https://youtube.com/@${perfil.youtube.replace('@', '')}`;
        linkYoutube.style.display = "flex";
      }

      // Actualizar TikTok
      const linkTiktok = document.getElementById("link-tiktok");
      if (perfil.tiktok && linkTiktok) {
        linkTiktok.href = `https://tiktok.com/@${perfil.tiktok.replace('@', '')}`;
        linkTiktok.style.display = "flex";
      }
    }
  } catch (e) {
    console.warn("Aviso: No se pudo cargar perfil.json.");
  }

  // ==========================================
  // 2. CARGAR PROYECTOS
  // ==========================================
  if (!contenedor) return;

  try {
    const respuesta = await fetch("datos/proyectos.json");
    if (!respuesta.ok) throw new Error("No se pudo cargar el JSON de proyectos");

    const data = await respuesta.json();
    const proyectos = data.proyectos || [];

    if (proyectos.length === 0) {
      contenedor.innerHTML = `<p class="vacio">Aún no hay proyectos. ¡Vuelve pronto!</p>`;
      return;
    }

    const ordenados = [...proyectos].sort(
      (a, b) => new Date(b.fecha) - new Date(a.fecha)
    );

    const fragmento = document.createDocumentFragment();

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

      const imagenPortada = p.galeria && p.galeria.length > 0 ? p.galeria[0].imagen : "";
      const totalImagenes = p.galeria ? p.galeria.length : 0;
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
          <!-- BOTÓN NUEVO PARA LEER MÁS -->
          <button class="proyecto__leer-mas" onclick="abrirTexto(${index})">Leer más</button>
          <div class="proyecto__chips">${chips}</div>
        </div>
      `;

      // Guardamos los datos de la galería y del proyecto completo
      window[`galeria_${index}`] = p.galeria || [];
      window[`proyecto_${index}`] = p; 
      
      fragmento.appendChild(card);
    });

    contenedor.appendChild(fragmento);

  } catch (error) {
    console.warn("Aviso:", error.message);
    contenedor.innerHTML = `<p class="vacio">Aún no hay proyectos. ¡Vuelve pronto!</p>`;
  }
});

// ==========================================
// 3. LÓGICA DEL MODAL DE GALERÍA
// ==========================================
let galeriaActual = [];
let indiceActual = 0;

window.abrirGaleria = (proyectoIndex) => {
  galeriaActual = window[`galeria_${proyectoIndex}`];
  if (!galeriaActual || galeriaActual.length === 0) return;
  
  indiceActual = 0;
  actualizarModal();
  
  // MEJORA: Bloquear el scroll del fondo
  document.body.style.overflow = "hidden";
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
  // MEJORA: Restaurar el scroll
  document.body.style.overflow = "auto";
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

// ==========================================
// 4. LÓGICA DEL MODAL DE TEXTO COMPLETO
// ==========================================
window.abrirTexto = (proyectoIndex) => {
  const proyecto = window[`proyecto_${proyectoIndex}`];
  if (!proyecto) return;
  
  document.getElementById("modal-texto-titulo").textContent = proyecto.titulo;
  document.getElementById("modal-texto-descripcion").textContent = proyecto.descripcion;
  
  // MEJORA: Bloquear el scroll del fondo
  document.body.style.overflow = "hidden";
  document.getElementById("modal-texto").style.display = "flex";
};

document.getElementById("modal-texto-cerrar").onclick = () => {
  document.getElementById("modal-texto").style.display = "none";
  // MEJORA: Restaurar el scroll
  document.body.style.overflow = "auto";
};

// ==========================================
// 5. CERRAR MODALES AL HACER CLIC FUERA
// ==========================================
window.onclick = (event) => {
  const modalGaleria = document.getElementById("modal-galeria");
  const modalTexto = document.getElementById("modal-texto");
  
  if (event.target === modalGaleria) {
    modalGaleria.style.display = "none";
    document.body.style.overflow = "auto"; // Restaurar scroll
  }
  if (event.target === modalTexto) {
    modalTexto.style.display = "none";
    document.body.style.overflow = "auto"; // Restaurar scroll
  }
};