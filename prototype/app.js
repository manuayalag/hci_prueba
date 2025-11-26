// Prototipo de dashboard de materias y notas (localStorage)
(function(){
  const LS_KEY = 'prototipo_materias_v1';
  const el = selector => document.querySelector(selector);
  const elAll = selector => Array.from(document.querySelectorAll(selector));

  const sampleData = [
    {id: id(), name: 'Interacción Humano-Computadora', code: 'HCI-701', description: 'Estudio de interfaces y experiencia de usuario.', grades: [
      {id: id(), value: 8.5, note: 'Parcial 1', date: new Date().toLocaleDateString()},
      {id: id(), value: 9.0, note: 'Proyecto', date: new Date().toLocaleDateString()}
    ]},
    {id: id(), name: 'Algoritmos Avanzados', code: 'ALG-508', description: 'Algoritmos y estructuras de datos avanzadas.', grades: []}
  ];

  // State
  let courses = load();
  let selectedCourseId = null;

  // Elements
  const coursesList = el('#coursesList');
  const btnAddCourse = el('#btnAddCourse');
  const contentArea = el('#contentArea');
  const modalBackdrop = el('#modalBackdrop');
  const modalContent = el('#modalContent');
  const modalClose = el('#modalClose');
  const mainTitle = el('#mainTitle');

  // Init
  renderCourses();

  btnAddCourse.addEventListener('click', ()=> openAddCourse());
  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (e)=>{ if(e.target===modalBackdrop) closeModal(); });

  // Helpers
  function id(){ return 'id_'+Math.random().toString(36).slice(2,9); }

  function load(){
    try{
      const raw = localStorage.getItem(LS_KEY);
      if(!raw) { localStorage.setItem(LS_KEY, JSON.stringify(sampleData)); return sampleData.slice(); }
      return JSON.parse(raw);
    } catch(e){ console.error(e); localStorage.removeItem(LS_KEY); return sampleData.slice(); }
  }

  function save(){ localStorage.setItem(LS_KEY, JSON.stringify(courses)); }

  function renderCourses(){
    coursesList.innerHTML = '';
    if(!courses || courses.length===0){ coursesList.innerHTML = '<div class="muted">Sin materias. Agrega la primera.</div>'; return; }
    courses.forEach(c => {
      const card = document.createElement('div');
      card.className = 'course-card';
      card.innerHTML = `<div class="meta"><div class="name">${escapeHtml(c.name)}</div><div class="code">${escapeHtml(c.code)}</div></div>
        <div class="course-actions">
          <button class="icon-btn" data-action="view" data-id="${c.id}">Ver</button>
          <button class="icon-btn" data-action="edit" data-id="${c.id}">Editar</button>
          <button class="icon-btn" data-action="delete" data-id="${c.id}">Borrar</button>
        </div>`;
      coursesList.appendChild(card);
    });
    // attach handlers
    elAll('.icon-btn').forEach(b=> b.addEventListener('click', onCourseAction));
  }

  function onCourseAction(e){
    const idAttr = e.currentTarget.dataset.id;
    const action = e.currentTarget.dataset.action;
    if(action==='view') openCourseDetails(idAttr);
    if(action==='edit') openEditCourse(idAttr);
    if(action==='delete') deleteCourse(idAttr);
  }

  function openAddCourse(){
    openModal(`
      <h3>Agregar Materia</h3>
      <div class="form-row"><input id="c_name" class="input" placeholder="Nombre de la materia"/></div>
      <div class="form-row"><input id="c_code" class="input" placeholder="Código (ej. HCI-701)"/></div>
      <div class="form-row"><textarea id="c_desc" class="input" placeholder="Descripción (opcional)"></textarea></div>
      <div class="form-actions"><button class="btn ghost" id="cancel">Cancelar</button><button class="btn primary" id="save">Guardar</button></div>
    `);
    el('#cancel').addEventListener('click', closeModal);
    el('#save').addEventListener('click', ()=>{
      const name = el('#c_name').value.trim();
      const code = el('#c_code').value.trim();
      const desc = el('#c_desc').value.trim();
      if(!name){ alert('El nombre es requerido'); return; }
      const newCourse = {id:id(),name,code,description:desc,grades:[]};
      courses.unshift(newCourse);
      save();
      renderCourses();
      closeModal();
      openCourseDetails(newCourse.id);
    });
  }

  function openEditCourse(courseId){
    const c = courses.find(x=>x.id===courseId); if(!c) return alert('Materia no encontrada');
    openModal(`
      <h3>Editar Materia</h3>
      <div class="form-row"><input id="c_name" class="input" value="${escapeHtml(c.name)}"/></div>
      <div class="form-row"><input id="c_code" class="input" value="${escapeHtml(c.code)}"/></div>
      <div class="form-row"><textarea id="c_desc" class="input">${escapeHtml(c.description||'')}</textarea></div>
      <div class="form-actions"><button class="btn ghost" id="cancel">Cancelar</button><button class="btn primary" id="save">Guardar cambios</button></div>
    `);
    el('#cancel').addEventListener('click', closeModal);
    el('#save').addEventListener('click', ()=>{
      c.name = el('#c_name').value.trim();
      c.code = el('#c_code').value.trim();
      c.description = el('#c_desc').value.trim();
      save(); renderCourses(); closeModal(); openCourseDetails(c.id);
    });
  }

  function deleteCourse(courseId){
    if(!confirm('¿Eliminar esta materia y todas sus notas?')) return;
    courses = courses.filter(x=>x.id!==courseId);
    save(); renderCourses(); contentArea.innerHTML = '<div class="empty">Materia eliminada. Selecciona otra o crea una nueva.</div>';
    mainTitle.textContent = 'Resumen';
  }

  function openCourseDetails(courseId){
    selectedCourseId = courseId;
    const c = courses.find(x=>x.id===courseId);
    if(!c) return;
    mainTitle.textContent = c.name;
    contentArea.innerHTML = `
      <div class="detail-header">
        <div>
          <div class="detail-title">${escapeHtml(c.name)}</div>
          <div class="detail-desc">${escapeHtml(c.code)} — ${escapeHtml(c.description||'')}</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center">
          <div class="small-tag">Promedio: ${calcAverage(c.grades)}</div>
          <button class="btn" id="btnAddGrade">+ Nota</button>
        </div>
      </div>
      <h4>Notas</h4>
      <div class="grades-list" id="gradesList">
        ${c.grades.length===0?'<div class="muted">No hay notas. Agrega una.</div>':' '}
      </div>
    `;
    // render grades
    const gradesList = el('#gradesList');
    c.grades.forEach(g=>{
      const item = document.createElement('div'); item.className='grade-item';
      item.innerHTML = `<div><div><strong>${g.value}</strong> <span class="small">${escapeHtml(g.note||'')}</span></div><div class="small muted">${escapeHtml(g.date||'')}</div></div>
        <div style="display:flex;gap:8px">
          <button class="icon-btn" data-action="editGrade" data-id="${g.id}">Editar</button>
          <button class="icon-btn" data-action="delGrade" data-id="${g.id}">Borrar</button>
        </div>`;
      gradesList.appendChild(item);
    });
    // attach events
    el('#btnAddGrade').addEventListener('click', ()=> openAddGrade(c.id));
    elAll('[data-action="editGrade"]').forEach(b=>b.addEventListener('click', onGradeAction));
    elAll('[data-action="delGrade"]').forEach(b=>b.addEventListener('click', onGradeAction));
  }

  function onGradeAction(e){
    const gid = e.currentTarget.dataset.id;
    const act = e.currentTarget.dataset.action;
    if(act==='editGrade') openEditGrade(selectedCourseId, gid);
    if(act==='delGrade') deleteGrade(selectedCourseId, gid);
  }

  function openAddGrade(courseId){
    openModal(`
      <h3>Agregar Nota</h3>
      <div class="form-row"><input id="g_val" class="input" placeholder="Valor (ej. 8.5)"/></div>
      <div class="form-row"><input id="g_note" class="input" placeholder="Descripción (ej. Parcial 1)"/></div>
      <div class="form-actions"><button class="btn ghost" id="cancel">Cancelar</button><button class="btn primary" id="save">Agregar</button></div>
    `);
    el('#cancel').addEventListener('click', closeModal);
    el('#save').addEventListener('click', ()=>{
      const val = parseFloat(el('#g_val').value);
      const note = el('#g_note').value.trim();
      if(isNaN(val)){ alert('Valor inválido'); return; }
      const c = courses.find(x=>x.id===courseId);
      c.grades.push({id:id(), value:val, note, date:new Date().toLocaleDateString()});
      save(); closeModal(); openCourseDetails(courseId);
    });
  }

  function openEditGrade(courseId, gradeId){
    const c = courses.find(x=>x.id===courseId); if(!c) return;
    const g = c.grades.find(x=>x.id===gradeId); if(!g) return;
    openModal(`
      <h3>Editar Nota</h3>
      <div class="form-row"><input id="g_val" class="input" value="${g.value}"/></div>
      <div class="form-row"><input id="g_note" class="input" value="${escapeHtml(g.note||'')}"/></div>
      <div class="form-actions"><button class="btn ghost" id="cancel">Cancelar</button><button class="btn primary" id="save">Guardar</button></div>
    `);
    el('#cancel').addEventListener('click', closeModal);
    el('#save').addEventListener('click', ()=>{
      const val = parseFloat(el('#g_val').value);
      const note = el('#g_note').value.trim();
      if(isNaN(val)){ alert('Valor inválido'); return; }
      g.value = val; g.note = note; g.date = new Date().toLocaleDateString();
      save(); closeModal(); openCourseDetails(courseId);
    });
  }

  function deleteGrade(courseId, gradeId){
    if(!confirm('¿Eliminar esta nota?')) return;
    const c = courses.find(x=>x.id===courseId); if(!c) return;
    c.grades = c.grades.filter(x=>x.id!==gradeId);
    save(); openCourseDetails(courseId);
  }

  // Modal helpers
  function openModal(html){
    modalContent.innerHTML = html;
    modalBackdrop.classList.remove('hidden');
  }
  function closeModal(){ modalBackdrop.classList.add('hidden'); modalContent.innerHTML = ''; }

  function calcAverage(grades){
    if(!grades || grades.length===0) return '—';
    const sum = grades.reduce((s,g)=>s + (parseFloat(g.value)||0),0);
    return (sum/grades.length).toFixed(2);
  }

  function escapeHtml(str){ if(!str && str!==0) return ''; return String(str).replace(/[&<>"']/g, function(m){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"}[m];}); }

  // Expose for debugging
  window._prototipo = {get state(){return courses}, save, load};
})();
