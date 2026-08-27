import { useState, useEffect, useContext } from "react";
import { editNota } from "../../services/notas.service";
import { ctxNotas } from "../../pages/Dashboard";

function ModalEditNota() {
  const [notas, setNotas] = useContext(ctxNotas);
  const [newValue, setNewValue] = useState({
    titulo: "",
    contenido: "",
  });

  // 1. Cargar datos iniciales
  useEffect(() => {
    // Buscar la nota por ID o tomar el objeto directo si guardaste el objeto en notaForEdit
    const targetId = typeof notas.notaForEdit === "object" ? notas.notaForEdit.id : notas.notaForEdit;
    const notaEncontrada = notas.notasSavesCtx.find((e) => e.id === targetId);

    if (notaEncontrada) {
      setNewValue({
        titulo: notaEncontrada.titulo || "",
        contenido: notaEncontrada.contenido || "",
      });
    }
  }, [notas.notaForEdit, notas.notasSavesCtx]);

  const handleSubmitEdit = async (e) => {
    e.preventDefault();

    const targetId = typeof notas.notaForEdit === "object" ? notas.notaForEdit.id : notas.notaForEdit;

    // 2. Petición a la API/Servicio
    const response = await editNota(targetId, newValue);
    // Si la API devuelve la nota editada la usamos, si no, usamos el objeto local actualizado
    const notaEditada = response?.nota || { id: targetId, ...newValue };

    // 3. Actualizar el Contexto y cerrar el modal
    setNotas((prev) => ({
      ...prev,
      notasSavesCtx: prev.notasSavesCtx.map((n) =>
        n.id === targetId ? { ...n, ...notaEditada } : n
      ),
      notaForEdit: null,
      viewModalEditNota: false,
    }));
  };

  const handleCerrar = () => {
    setNotas((prev) => ({
      ...prev,
      notaForEdit: null,
      viewModalEditNota: false,
    }));
  };

  return (
    <div className="cyber-overlay" onClick={handleCerrar}>
      <div
        className="cyber-card cyber-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="cyber-close-btn"
          aria-label="Cerrar modal"
          onClick={handleCerrar}
        >
          ✕
        </button>

        <h2 className="cyber-title">EDIT_NOTE.EXE</h2>

        <form className="cyber-form" onSubmit={handleSubmitEdit}>
          <div className="cyber-form-group">
            <label htmlFor="edit-title" className="cyber-label">
              TÍTULO
            </label>
            <input
              id="edit-title"
              type="text"
              value={newValue.titulo}
              placeholder="Escribe un título..."
              className="cyber-input"
              onChange={(e) =>
                setNewValue((prev) => ({ ...prev, titulo: e.target.value }))
              }
            />
          </div>

          <div className="cyber-form-group">
            <label htmlFor="edit-content" className="cyber-label">
              CONTENIDO
            </label>
            <textarea
              id="edit-content"
              rows={5}
              value={newValue.contenido}
              placeholder="Detalles de la nota..."
              className="cyber-input cyber-textarea"
              onChange={(e) =>
                setNewValue((prev) => ({ ...prev, contenido: e.target.value }))
              }
            />
          </div>

          <div className="cyber-modal-actions">
            <button
              type="button"
              className="cyber-btn cyber-btn-delete"
              onClick={handleCerrar}
            >
              CANCELAR
            </button>
            <button type="submit" className="cyber-btn cyber-btn-edit">
              GUARDAR_CAMBIOS
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ModalEditNota;