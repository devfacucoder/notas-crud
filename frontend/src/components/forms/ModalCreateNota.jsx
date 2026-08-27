import { useState, useContext } from "react";
import { createNota } from "../../services/notas.service";
import { ctxNotas } from "../../pages/Dashboard";
function ModalCreateNota({ isOpen, onClose }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [notas, setNotas] = useContext(ctxNotas);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = await createNota({ titulo: title, contenido: content });
    if (data !== null) {
      // Extraemos la nota creada según la respuesta del backend (data.nota o data)
      const nuevaNota = data.nota || data;

      setNotas((prev) => ({
        ...prev,
        // Agregamos la nueva nota al array existente
        notasSavesCtx: [...prev.notasSavesCtx, nuevaNota],
      }));
    }

    setTitle("");
    setContent("");
    onClose(false);
  };

  return (
    <div className="cyber-overlay">
      <div className="cyber-card cyber-modal">
        {/* Botón X de Cierre */}
        <button
          onClick={() => onClose(false)}
          type="button"
          className="cyber-close-btn"
          aria-label="Cerrar modal"
        >
          ✕
        </button>

        <h2 className="cyber-title">NUEVA_NOTA//</h2>

        <form onSubmit={handleSubmit} className="cyber-form">
          <div className="cyber-form-group">
            <label htmlFor="title" className="cyber-label">
              TÍTULO
            </label>
            <input
              id="title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Escribe un título..."
              className="cyber-input"
            />
          </div>

          <div className="cyber-form-group">
            <label htmlFor="content" className="cyber-label">
              CONTENIDO
            </label>
            <textarea
              id="content"
              rows={4}
              required
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Detalles de la nota..."
              className="cyber-input cyber-textarea"
            />
          </div>

          <div className="cyber-modal-actions">
            <button
              type="button"
              onClick={() => onClose(false)}
              className="cyber-btn cyber-btn-delete"
            >
              CANCELAR
            </button>
            <button type="submit" className="cyber-btn cyber-btn-edit">
              GUARDAR_
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ModalCreateNota;
