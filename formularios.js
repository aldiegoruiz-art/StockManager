document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('form-cliente');
  const mensaje = document.getElementById('mensaje-form');
  form.addEventListener('submit', event => {
    event.preventDefault(); mensaje.textContent = ''; mensaje.className = 'inline-message';
    const datos = Object.fromEntries(new FormData(form).entries());
    for (const campo of ['nombre','apellidoPaterno','apellidoMaterno','telefono','correo','domicilio']) {
      if (!String(datos[campo] || '').trim()) { mensaje.textContent = 'Completa todos los campos obligatorios.'; mensaje.classList.add('error'); form.elements[campo].focus(); return; }
    }
    const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.correo.trim());
    if (!correoValido) { mensaje.textContent = 'Escribe un correo electrónico válido.'; mensaje.classList.add('error'); form.elements.correo.focus(); return; }
    const telefonoValido = /^[0-9+()\s-]{7,20}$/.test(datos.telefono.trim());
    if (!telefonoValido) { mensaje.textContent = 'Revisa el número de teléfono.'; mensaje.classList.add('error'); form.elements.telefono.focus(); return; }
    if (datos.movil.trim() && !/^[0-9+()\s-]{7,20}$/.test(datos.movil.trim())) { mensaje.textContent = 'Revisa el número móvil.'; mensaje.classList.add('error'); form.elements.movil.focus(); return; }
    const mascotas = Number(datos.mascotas);
    if (!Number.isInteger(mascotas) || mascotas < 0 || mascotas > 99) { mensaje.textContent = 'La cantidad de mascotas debe ser un número entre 0 y 99.'; mensaje.classList.add('error'); form.elements.mascotas.focus(); return; }
    try {
      const clientes = VidaAnimalDB.obtenerClientes();
      const correoExiste = clientes.some(c => c.correo.toLowerCase() === datos.correo.trim().toLowerCase());
      if (correoExiste) { mensaje.textContent = 'Ya existe un cliente registrado con ese correo.'; mensaje.classList.add('error'); form.elements.correo.focus(); return; }
      clientes.push({ id: VidaAnimalDB.generarId(clientes), ...Object.fromEntries(Object.entries(datos).map(([k,v]) => [k, typeof v === 'string' ? v.trim() : v])), mascotas });
      VidaAnimalDB.guardarClientes(clientes); location.href = 'clientes.html?guardado=1';
    } catch (error) { mensaje.textContent = 'No se pudo guardar el cliente en este navegador.'; mensaje.classList.add('error'); }
  });
});
