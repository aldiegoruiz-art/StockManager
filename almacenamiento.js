(function () {
  const CLAVE = 'vidaanimal_clientes_v1';
  const iniciales = [
    { id: 'C-001', nombre: 'María', apellidoPaterno: 'González', apellidoMaterno: 'López', telefono: '55 5512 3480', movil: '55 7812 3401', correo: 'maria.lopez@email.com', domicilio: 'Av. Nezahualcóyotl #123, Col. Reforma', mascotas: 2 },
    { id: 'C-002', nombre: 'Carlos', apellidoPaterno: 'Ramírez', apellidoMaterno: 'Pérez', telefono: '55 4321 9087', movil: '55 6789 1023', correo: 'carlos.r@email.com', domicilio: 'Calle Fresno #45, Col. Centro', mascotas: 1 },
    { id: 'C-003', nombre: 'Andrea', apellidoPaterno: 'Hernández', apellidoMaterno: 'Torres', telefono: '55 2468 1357', movil: '55 9876 1200', correo: 'andrea.t@email.com', domicilio: 'Av. Las Flores #89, Col. Jardines', mascotas: 3 }
  ];
  function obtenerClientes() {
    try {
      const guardados = localStorage.getItem(CLAVE);
      if (guardados === null) { localStorage.setItem(CLAVE, JSON.stringify(iniciales)); return [...iniciales]; }
      const datos = JSON.parse(guardados);
      return Array.isArray(datos) ? datos : [];
    } catch (error) { console.error('No fue posible leer los clientes:', error); return []; }
  }
  function guardarClientes(clientes) { localStorage.setItem(CLAVE, JSON.stringify(clientes)); }
  function generarId(clientes) {
    const mayor = clientes.reduce((max, cliente) => { const n = Number(String(cliente.id || '').replace('C-', '')); return Number.isFinite(n) ? Math.max(max, n) : max; }, 0);
    return `C-${String(mayor + 1).padStart(3, '0')}`;
  }
  window.VidaAnimalDB = { obtenerClientes, guardarClientes, generarId };
})();
