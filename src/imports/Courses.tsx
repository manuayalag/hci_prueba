import React, { useEffect, useState } from "react";

type Grade = { id: string; value: number; note?: string; date?: string };
type Course = { id: string; name: string; code?: string; description?: string; grades: Grade[] };

const LS_KEY = "prototipo_materias_v1";

const uid = () => "id_" + Math.random().toString(36).slice(2, 9);

const loadCourses = (): Course[] => {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Course[];
  } catch (e) {
    console.error(e);
    return [];
  }
};

export default function Courses({ embedded }: { embedded?: boolean } = {}) {
  const [courses, setCourses] = useState<Course[]>(() => loadCourses());
  const [selected, setSelected] = useState<string | null>(null);
  const [modal, setModal] = useState<React.ReactNode | null>(null);

  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(courses));
  }, [courses]);

  // Add sample if empty to make UI visible
  useEffect(() => {
    if (courses.length === 0) {
      setCourses([
        { id: uid(), name: "Interacción Humano-Computadora", code: "HCI-701", description: "Estudio de interfaces y experiencia de usuario.", grades: [{ id: uid(), value: 8.5, note: 'Parcial 1', date: new Date().toLocaleDateString() }] },
        { id: uid(), name: "Algoritmos Avanzados", code: "ALG-508", description: "Algoritmos y estructuras de datos avanzadas.", grades: [] },
      ]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function openAddCourse() {
    let name = "";
    let code = "";
    let description = "";
    setModal(
      <div>
        <h3 className="text-[16px] font-medium">Agregar Materia</h3>
        <div className="mt-[8px]">
          <input className="input" placeholder="Nombre" onChange={(e) => (name = e.target.value)} />
        </div>
        <div className="mt-[8px]">
          <input className="input" placeholder="Código" onChange={(e) => (code = e.target.value)} />
        </div>
        <div className="mt-[8px]">
          <textarea className="input" placeholder="Descripción" onChange={(e) => (description = e.target.value)} />
        </div>
        <div className="mt-[12px] flex justify-end gap-[8px]">
          <button className="btn ghost" onClick={() => setModal(null)}>Cancelar</button>
          <button
            className="btn primary"
            onClick={() => {
              if (!name.trim()) return alert("El nombre es requerido");
              const c: Course = { id: uid(), name: name.trim(), code: code.trim(), description: description.trim(), grades: [] };
              setCourses((s) => [c, ...s]);
              setSelected(c.id);
              setModal(null);
            }}
          >
            Guardar
          </button>
        </div>
      </div>
    );
  }

  function openAddGrade(courseId: string) {
    let value = "";
    let note = "";
    setModal(
      <div>
        <h3 className="text-[16px] font-medium">Agregar Nota</h3>
        <div className="mt-[8px]"><input className="input" placeholder="Valor (ej. 8.5)" onChange={(e) => (value = e.target.value)} /></div>
        <div className="mt-[8px]"><input className="input" placeholder="Descripción" onChange={(e) => (note = e.target.value)} /></div>
        <div className="mt-[12px] flex justify-end gap-[8px]"><button className="btn ghost" onClick={() => setModal(null)}>Cancelar</button>
          <button className="btn primary" onClick={() => {
            const v = parseFloat(value);
            if (isNaN(v)) return alert('Valor inválido');
            setCourses(prev => prev.map(c => c.id === courseId ? { ...c, grades: [...c.grades, { id: uid(), value: v, note, date: new Date().toLocaleDateString() }] } : c));
            setModal(null);
          }}>Agregar</button></div>
      </div>
    );
  }

  function openEditGrade(courseId: string, gradeId: string) {
    const c = courses.find(x => x.id === courseId); if (!c) return;
    const g = c.grades.find(x => x.id === gradeId); if (!g) return;
    let value = String(g.value); let note = g.note || '';
    setModal(
      <div>
        <h3 className="text-[16px] font-medium">Editar Nota</h3>
        <div className="mt-[8px]"><input className="input" defaultValue={value} onChange={(e) => (value = e.target.value)} /></div>
        <div className="mt-[8px]"><input className="input" defaultValue={note} onChange={(e) => (note = e.target.value)} /></div>
        <div className="mt-[12px] flex justify-end gap-[8px]"><button className="btn ghost" onClick={() => setModal(null)}>Cancelar</button>
          <button className="btn primary" onClick={() => {
            const v = parseFloat(value); if (isNaN(v)) return alert('Valor inválido');
            setCourses(prev => prev.map(cc => cc.id !== courseId ? cc : { ...cc, grades: cc.grades.map(gg => gg.id === gradeId ? { ...gg, value: v, note, date: new Date().toLocaleDateString() } : gg) }));
            setModal(null);
          }}>Guardar</button></div>
      </div>
    );
  }

  function deleteGrade(courseId: string, gradeId: string) {
    if (!confirm('Eliminar nota?')) return;
    setCourses(prev => prev.map(c => c.id === courseId ? { ...c, grades: c.grades.filter(g => g.id !== gradeId) } : c));
  }

  function deleteCourse(courseId: string) {
    if (!confirm('Eliminar materia y sus notas?')) return;
    setCourses(prev => prev.filter(c => c.id !== courseId));
    if (selected === courseId) setSelected(null);
  }

  const selectedCourse = courses.find(c => c.id === selected) || null;

  const outerClass = embedded ? "w-full" : "absolute right-[26px] top-[102px] w-[520px] z-40";

  return (
    <div className={outerClass}>
      <div className="flex gap-[12px]">
        <div className="w-[260px] bg-[var(--card)] p-[12px] rounded-[12px] shadow-[0px_6px_14px_-6px_rgba(19,25,39,0.12),0px_10px_32px_-4px_rgba(19,25,39,0.1)]">
          <div className="flex justify-between items-center">
            <div className="font-[\'Imprima:Regular\',sans-serif] font-medium text-[14px]">Mis Materias</div>
            <button className="bg-[#7e4669] text-white px-[12px] py-[6px] rounded-[8px] text-[11px]" onClick={openAddCourse}>+ NUEVA</button>
          </div>

          <div className="mt-[10px] flex flex-col gap-[8px] max-h-[420px] overflow-auto">
            {courses.map(c => (
              <div key={c.id} className="flex justify-between items-center p-[8px] bg-[var(--card)] rounded-[8px] border border-[var(--sidebar-border)]" >
                <div onClick={() => setSelected(c.id)} style={{ cursor: 'pointer' }}>
                  <div className="font-medium">{c.name}</div>
                  <div className="text-[12px] text-[var(--muted-foreground)]">{c.code}</div>
                </div>
                <div className="flex gap-[6px]">
                  <button className="btn" onClick={() => setSelected(c.id)}>Ver</button>
                  <button className="btn" onClick={() => {
                    const name = prompt('Nuevo nombre', c.name); if (name) setCourses(prev => prev.map(cc => cc.id === c.id ? { ...cc, name } : cc));
                  }}>Editar</button>
                  <button className="btn" onClick={() => deleteCourse(c.id)}>Borrar</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 bg-[var(--card)] p-[12px] rounded-[12px]">
          {!selectedCourse ? (
            <div className="text-[var(--muted-foreground)]">Selecciona una materia desde la izquierda.</div>
          ) : (
            <div>
              <div className="flex justify-between items-center">
                <div>
                  <div className="text-[18px] font-[\'Imprima:Regular\',sans-serif] font-semibold">{selectedCourse.name}</div>
                  <div className="text-[12px] text-[var(--muted-foreground)]">{selectedCourse.code} — {selectedCourse.description}</div>
                </div>
                <div className="flex items-center gap-[8px]">
                  <div className="bg-[var(--accent)] text-[var(--accent-foreground)] px-[8px] py-[6px] rounded-[8px]">Prom: {selectedCourse.grades.length ? (selectedCourse.grades.reduce((s, g) => s + g.value, 0) / selectedCourse.grades.length).toFixed(2) : '—'}</div>
                  <button className="bg-[#211f1f] text-white px-[10px] py-[8px] rounded-[8px]" onClick={() => openAddGrade(selectedCourse.id)}>+ Nota</button>
                </div>
              </div>

              <h4 className="mt-[12px]">Notas</h4>
              <div className="flex flex-col gap-[8px]">
                {selectedCourse.grades.length === 0 ? <div className="text-[var(--muted-foreground)]">No hay notas.</div> : selectedCourse.grades.map(g => (
                  <div key={g.id} className="flex justify-between items-center p-[8px] bg-[var(--card-foreground)] rounded-[8px]">
                    <div>
                      <div className="font-semibold">{g.value} <span className="text-[13px] text-[var(--muted-foreground)]">{g.note}</span></div>
                      <div className="text-[12px] text-[var(--muted-foreground)]">{g.date}</div>
                    </div>
                    <div className="flex gap-[8px]">
                      <button className="btn" onClick={() => openEditGrade(selectedCourse.id, g.id)}>Editar</button>
                      <button className="btn" onClick={() => deleteGrade(selectedCourse.id, g.id)}>Borrar</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* modal */}
      {modal && (
        <div className="absolute inset-0 flex items-center justify-center" style={{ background: 'rgba(2,6,23,0.6)' }} onClick={() => setModal(null)}>
          <div className="bg-[var(--popover)] text-[var(--popover-foreground)] p-[16px] rounded-[10px] w-[560px]" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-end"><button onClick={() => setModal(null)} className="text-[var(--muted-foreground)]">✕</button></div>
            <div>{modal}</div>
          </div>
        </div>
      )}
    </div>
  );
}
