import { useState, useContext } from "react";
//import "./CardNotes.css";

import { AiTwotoneEye } from "react-icons/ai";
import { ctxNotas } from "../../pages/Dashboard";
import ViewModalNota from "./ViewModalNota";
function CardNotes({ contenido, titulo, fechaCreacion, idNota }) {
  const [notas, setNotas] = useContext(ctxNotas);
  const [fecha] = useState(new Date(fechaCreacion));
  // Formatear mes y minutos para asegurar siempre 2 dígitos
  const dia = String(fecha.getDate()).padStart(2, "0");
  const mes = String(fecha.getMonth() + 1).padStart(2, "0");
  const anio = fecha.getFullYear();
  const horas = String(fecha.getHours()).padStart(2, "0");
  const minutos = String(fecha.getMinutes()).padStart(2, "0");

  return (
    <div className="cyber-card h-[250px]">
      <div className="cyber-card-content">
        {/* Título */}
        <h3 className="cyber-title">{titulo ? titulo : "SIN_TÍTULO.DAT"}</h3>

        {/* Contenido */}
        <p className="cyber-text">{contenido ? contenido : "SIN_CONTENIDO"}</p>
      </div>

      {/* Fecha y hora */}
      <div className="cyber-footer">
        <div className="cyber-timestamp">
          <p>{`${dia}/${mes}/${anio}`}</p>
          <p>{`${horas}:${minutos} HRS`}</p>
        </div>

        {/* Botones */}
        <div className="cyber-actions">
          <button
            className="cyber-btn cyber-btn-edit"
            onClick={() => {
              setNotas((prev) => ({
                ...prev,
                viewModal: true,
                notaViewde: idNota,
              }));
            }}
          >
            <AiTwotoneEye />
          </button>

          <button
            onClick={() =>
              setNotas((prev) => ({
                ...prev,
                notaForEdit: idNota,
                viewModalEditNota: true,
              }))
            }
            type="button"
            className="cyber-btn cyber-btn-edit"
            title="Editar nota"
          >
            ✏️
          </button>

          <button
            onClick={() => {
              setNotas((prev) => ({
                ...prev,
                notaForDelete: idNota,
                viewModalDeleteNota: true,
              }));
            }}
            type="button"
            className="cyber-btn cyber-btn-delete"
            title="Eliminar nota"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
}

export default CardNotes;
