function renderProyectos() {
  const contenedor = document.getElementById('lista-proyectos');

  PROYECTOS.forEach(p => {
    const card = document.createElement('article');
    card.classList.add('card');

    card.innerHTML = `
      ${p.imagen ? `<img src="${p.imagen}" alt="${p.titulo}" loading="lazy">` : ''}
      <h2>${p.titulo}</h2>
      <p>${p.descripcion}</p>
      <small>${p.fecha}</small>
      <div class="tags">
        ${p.tecnologias.map(t => `<span>${t}</span>`).join('')}
      </div>
      ${p.enlace ? `<a href="${p.enlace}" target="_blank" rel="noopener">Ver proyecto →</a>` : ''}
    `;

    contenedor.appendChild(card);
  });
}

renderProyectos();