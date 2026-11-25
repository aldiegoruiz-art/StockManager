(() => {
  const config = {
    mascotas: { singular:"mascota", plural:"mascotas", key:"vidaanimal_mascotas_v1", idPrefix:"M",
      fields:[["nombre","Nombre"],["especie","Especie"],["raza","Raza"],["sexo","Sexo"],["edad","Edad"],["peso","Peso"],["color","Color"],["dueno","Dueño"]] },
    empleados: { singular:"empleado", plural:"empleados", key:"vidaanimal_empleados_v1", idPrefix:"E",
      fields:[["nombre","Nombre"],["apellidoPaterno","Apellido paterno"],["apellidoMaterno","Apellido materno"],["puesto","Puesto / Rol"],["telefono","Teléfono"],["correo","Correo electrónico"],["turno","Horario / turno"]] },
    servicios: { singular:"servicio", plural:"servicios", key:"vidaanimal_servicios_v1", idPrefix:"S",
      fields:[["nombre","Nombre del servicio"],["especialidad","Especialidad"],["especialista","Médico especialista"],["costo","Costo"],["duracion","Duración estimada"],["consultorio","Consultorio"],["horario","Horarios disponibles"],["requisitos","Requisitos previos"]] },
    usuarios: { singular:"usuario", plural:"usuarios", key:"vidaanimal_usuarios_v1", idPrefix:"U",
      fields:[["nombre","Nombre"],["correo","Correo electrónico"],["rol","Rol"],["estado","Estado"]] },
    citas: { singular:"cita", plural:"citas", key:"vidaanimal_citas_v1", idPrefix:"CT",
      fields:[["mascota","Mascota"],["dueno","Dueño"],["servicio","Servicio"],["fecha","Fecha"],["hora","Hora"],["veterinario","Médico veterinario"],["estado","Estado"],["observaciones","Observaciones"]] }
  };
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const read = k => { try { return JSON.parse(localStorage.getItem(k) || "[]"); } catch { return []; } };
  const write = (k,v) => localStorage.setItem(k, JSON.stringify(v));
  const cfg = config[document.body.dataset.module];
  if (!cfg) return;
  const rows = () => read(cfg.key);
  const nextId = arr => `${cfg.idPrefix}-${String(arr.reduce((m,x)=>Math.max(m,Number(String(x.id).split("-").pop())||0),0)+1).padStart(3,"0")}`;
  const params = new URLSearchParams(location.search);
  const id = params.get("id");
  const record = rows().find(x=>x.id===id);

  if (document.body.dataset.view === "list") {
    const list = document.getElementById("module-list"), search = document.getElementById("module-search"), count = document.getElementById("module-count");
    const render = () => {
      const q=(search?.value||"").trim().toLocaleLowerCase("es");
      const filtered=rows().filter(r=>cfg.fields.some(([k])=>String(r[k]??"").toLocaleLowerCase("es").includes(q)) || String(r.id).toLowerCase().includes(q));
      count.textContent=`${filtered.length} ${cfg.singular}${filtered.length===1?" registrado":"s registrados"}`;
      list.innerHTML=filtered.length?filtered.map(r=>`<article class="client-card"><div class="client-card-top"><div class="client-avatar">${esc((r.nombre||r.mascota||"?").slice(0,2).toUpperCase())}</div><div class="client-name"><h2>${esc(r.nombre||r.mascota||r.id)}</h2><span>${esc(r.id)}</span></div><span class="card-paw">🐾</span></div>${cfg.fields.slice(1,4).map(([k,label])=>`<p class="client-line"><span>•</span>${esc(label)}: ${esc(r[k]||"Sin registrar")}</p>`).join("")}<a class="btn btn-soft btn-card" href="consultar-${cfg.singular}.html?id=${encodeURIComponent(r.id)}">◉ Consultar</a></article>`).join(""):`<div class="empty-state"><div class="empty-icon">🐾</div><h2>${q?"No se encontraron resultados":`Aún no hay ${cfg.plural} registrados`}</h2><p>${q?"Prueba con otro término.":"Agrega el primer registro para comenzar."}</p><a class="btn btn-primary" href="nuevo-${cfg.singular}.html">＋ Añadir ${cfg.singular}</a></div>`;
    };
    search?.addEventListener("input",render); render();
  }

  if (document.body.dataset.view === "form") {
    const form=document.getElementById("module-form"), title=document.getElementById("form-title"), msg=document.getElementById("form-message");
    const editing=Boolean(id);
    if(editing && !record){ msg.textContent="No se encontró el registro."; msg.classList.add("error"); form.hidden=true; return; }
    title.textContent=editing?`Editar ${cfg.singular}`:`Añadir ${cfg.singular}`;
    form.innerHTML=cfg.fields.map(([key,label])=>{
      const val=record?.[key]??"";
      if(key==="sexo"||key==="estado"||key==="rol") {
        const opts=key==="sexo"?["Hembra","Macho","No especificado"]:key==="estado"?["Pendiente","Confirmada","En proceso","Completada","Cancelada","Activo","Inactivo"]:["Administrador","Recepción","Veterinario","Estilista","Auxiliar"];
        return `<label>${label}<select name="${key}" required>${opts.map(o=>`<option ${val===o?"selected":""}>${o}</option>`).join("")}</select></label>`;
      }
      const type=["costo","edad","peso"].includes(key)?"number":key==="correo"?"email":key==="fecha"?"date":"text";
      return `<label class="${["observaciones","requisitos","horario"].includes(key)?"full-field":""}">${label}<input name="${key}" type="${type}" ${type==="number"?'min="0" step="any"':""} value="${esc(val)}" ${key==="observaciones"?"":"required"}></label>`;
    }).join("")+`<div class="form-actions full-field"><a class="btn btn-outline" href="${cfg.plural}.html">Cancelar</a><button class="btn btn-primary" type="submit">Guardar ${cfg.singular}</button></div>`;
    form.addEventListener("submit",e=>{
      e.preventDefault(); const data=Object.fromEntries(new FormData(form).entries());
      if(data.correo && rows().some(x=>x.correo?.toLowerCase()===data.correo.toLowerCase() && x.id!==id)){msg.textContent="Ya existe un registro con ese correo.";msg.classList.add("error");return;}
      const all=rows();
      if(editing){const i=all.findIndex(x=>x.id===id);all[i]={...all[i],...data};}
      else all.push({id:nextId(all),...data});
      write(cfg.key,all);location.href=`${cfg.plural}.html?guardado=1`;
    });
  }

  if (document.body.dataset.view === "detail") {
    const box=document.getElementById("module-detail");
    if(!record){box.innerHTML='<div class="empty-state"><h2>No se encontró el registro</h2><a class="btn btn-primary" href="'+cfg.plural+'.html">Volver</a></div>';return;}
    box.innerHTML=`<section class="profile-card"><div class="profile-avatar">${esc((record.nombre||record.mascota||"?").slice(0,2).toUpperCase())}</div><h2>${esc(record.nombre||record.mascota||cfg.singular)}</h2><span class="id-pill">${esc(record.id)}</span><div class="profile-pets">🐾</div></section><section class="detail-card"><h2>Información de ${cfg.singular}</h2><dl class="detail-list">${cfg.fields.map(([k,label])=>`<div><dt>${esc(label)}</dt><dd>${esc(record[k]||"No registrado")}</dd></div>`).join("")}<div><dt>Identificador</dt><dd>${esc(record.id)}</dd></div></dl><div class="form-actions"><a class="btn btn-outline" href="${cfg.plural}.html">← Regresar</a><a class="btn btn-primary" href="nuevo-${cfg.singular}.html?id=${encodeURIComponent(record.id)}">Editar</a><button id="delete-record" class="btn btn-outline" type="button">Eliminar</button></div></section>`;
    document.getElementById("delete-record").addEventListener("click",()=>{
      if(!confirm(`¿Deseas eliminar este registro de ${cfg.singular}?`))return;
      write(cfg.key,rows().filter(x=>x.id!==id));location.href=`${cfg.plural}.html`;
    });
  }
})();
