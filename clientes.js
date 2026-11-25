document.addEventListener('DOMContentLoaded', () => {
  const lista = document.getElementById('lista-clientes');
  const busqueda = document.getElementById('busqueda');
  const contador = document.getElementById('contador');
  const resumen = document.getElementById('resumen');
  const paginacion = document.getElementById('paginacion');
  const mensaje = document.getElementById('mensaje');
  const porPagina = 6;
  let pagina = 1;
  const escapar = (valor) => String(valor ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function renderizar() {
    const todos = VidaAnimalDB.obtenerClientes();
    const termino = busqueda.value.trim().toLocaleLowerCase('es');
    const filtrados = todos.filter(c => [c.id,c.nombre,c.apellidoPaterno,c.apellidoMaterno,c.telefono,c.movil,c.correo].join(' ').toLocaleLowerCase('es').includes(termino));
    const totalPaginas = Math.max(1, Math.ceil(filtrados.length / porPagina));
    pagina = Math.min(pagina, totalPaginas);
    const visibles = filtrados.slice((pagina - 1) * porPagina, pagina * porPagina);
    contador.textContent = `${todos.length} ${todos.length === 1 ? 'cliente registrado' : 'clientes registrados'}`;
    resumen.textContent = filtrados.length ? `Mostrando ${((pagina - 1) * porPagina) + 1}–${Math.min(pagina * porPagina, filtrados.length)} de ${filtrados.length}` : '';
    if (!filtrados.length) {
      lista.innerHTML = `<div class="empty-state"><div class="empty-icon">${todos.length ? '🔎' : '🐾'}</div><h2>${todos.length ? 'No se encontraron resultados' : 'Aún no hay clientes registrados'}</h2><p>${todos.length ? 'Intenta con otro nombre, teléfono o correo.' : 'Añade el primer propietario al directorio.'}</p>${todos.length ? '' : '<a class="btn btn-primary" href="nuevo-cliente.html">＋ Añadir primer cliente</a>'}</div>`;
      paginacion.innerHTML = ''; return;
    }
    lista.innerHTML = visibles.map(c => `<article class="client-card"><div class="client-card-top"><div class="client-avatar">${escapar((c.nombre || '?').charAt(0))}${escapar((c.apellidoPaterno || '').charAt(0))}</div><div class="client-name"><h2>${escapar(c.nombre)} ${escapar(c.apellidoPaterno)}</h2><span>${escapar(c.id)}</span></div><span class="card-paw">🐾</span></div><p class="client-line"><span>☎</span>${escapar(c.telefono || 'Sin teléfono')}</p><p class="client-line"><span>✉</span>${escapar(c.correo || 'Sin correo')}</p><p class="client-line pet-count"><span>🐾</span>${Number(c.mascotas) || 0} ${(Number(c.mascotas) || 0) === 1 ? 'mascota registrada' : 'mascotas registradas'}</p><a class="btn btn-soft btn-card" href="consultar-cliente.html?id=${encodeURIComponent(c.id)}">◉ Consultar</a></article>`).join('');
    paginacion.innerHTML = `<button class="page-btn" ${pagina === 1 ? 'disabled' : ''} data-page="${pagina - 1}" aria-label="Página anterior">‹</button>${Array.from({length: totalPaginas}, (_,i) => `<button class="page-btn ${pagina === i+1 ? 'selected' : ''}" data-page="${i+1}">${i+1}</button>`).join('')}<button class="page-btn" ${pagina === totalPaginas ? 'disabled' : ''} data-page="${pagina + 1}" aria-label="Página siguiente">›</button>`;
    paginacion.querySelectorAll('[data-page]').forEach(btn => btn.addEventListener('click', () => { pagina = Number(btn.dataset.page); renderizar(); }));
  }
  busqueda.addEventListener('input', () => { pagina = 1; renderizar(); });
  const params = new URLSearchParams(location.search);
  if (params.get('guardado') === '1') { mensaje.textContent = '✓ Cliente guardado correctamente.'; mensaje.classList.add('success'); }
  renderizar();
});
