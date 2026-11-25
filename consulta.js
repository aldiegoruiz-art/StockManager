document.addEventListener('DOMContentLoaded', () => {
  const contenedor = document.getElementById('detalle-cliente');
  const mensaje = document.getElementById('mensaje-consulta');
  const id = new URLSearchParams(location.search).get('id');
  const c = VidaAnimalDB.obtenerClientes().find(cliente => cliente.id === id);
  if (!c) { mensaje.textContent = 'No se encontró el cliente solicitado.'; mensaje.classList.add('error'); contenedor.innerHTML = '<a class="btn btn-primary" href="clientes.html">Volver al directorio</a>'; return; }
  const texto = v => String(v || 'No registrado').replace(/[&<>"']/g, x => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
  const nombre = `${c.nombre} ${c.apellidoPaterno} ${c.apellidoMaterno}`;
  contenedor.innerHTML = `<section class="profile-card"><div class="profile-avatar">${texto((c.nombre || '?').charAt(0))}${texto((c.apellidoPaterno || '').charAt(0))}</div><h2>${texto(nombre)}</h2><span class="id-pill">${texto(c.id)}</span><div class="profile-pets">🐶　🐱</div><div class="pet-total"><strong>${Number(c.mascotas) || 0}</strong><span>${Number(c.mascotas) === 1 ? 'mascota registrada' : 'mascotas registradas'}</span></div></section><section class="detail-card"><h2>Datos de contacto</h2><dl class="detail-list"><div><dt>Nombre completo</dt><dd>${texto(nombre)}</dd></div><div><dt>Teléfono</dt><dd>${texto(c.telefono)}</dd></div><div><dt>Móvil</dt><dd>${texto(c.movil)}</dd></div><div><dt>Correo electrónico</dt><dd>${texto(c.correo)}</dd></div><div><dt>Domicilio</dt><dd>${texto(c.domicilio)}</dd></div><div><dt>Identificador</dt><dd>${texto(c.id)}</dd></div></dl><a class="btn btn-outline" href="clientes.html">← Regresar al directorio</a></section>`;
});
