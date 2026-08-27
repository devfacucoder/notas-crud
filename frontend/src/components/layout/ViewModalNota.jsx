import { useEffect, useContext } from "react";
import { ctxNotas } from "../../pages/Dashboard";
import { useState } from "react";
function ViewModalNota({ onClose, pNota = {} }) {
  // Manejar cierre con la tecla Escape
  const [notas, setNotas] = useContext(ctxNotas);
  const [nota, setNota] = useState({
    titulo: "hola",
    contenido: "hola",
  });
  const fecha = new Date(nota.createdAt || nota.fechaCreacion);
  const dia = String(fecha.getDate()).padStart(2, "0");
  const mes = String(fecha.getMonth() + 1).padStart(2, "0");
  const anio = fecha.getFullYear();
  const horas = String(fecha.getHours()).padStart(2, "0");
  const minutos = String(fecha.getMinutes()).padStart(2, "0");
  useEffect(() => {
    let val = notas.notasSavesCtx.find((e) => e.id == notas.notaViewde);
    setNota(val);
  }, []);

  return (
    <div className="cyber-overlay" onClick={onClose}>
      {/* stopPropagation evita que se cierre el modal al hacer clic dentro del contenido */}
      <div
        className="cyber-card cyber-modal cyber-modal-view flex flex-col gap-2"
      >
        {/* Botón X de Cierre */}
        <button
          type="button"
          className="cyber-close-btn"
          aria-label="Cerrar modal"
          onClick={() => {
            setNotas((prev) => ({ ...prev, viewModal: false }));
          }}
        >
          ✕
        </button>

        {/* Encabezado */}
        <div className="cyber-view-header">
          <span className="cyber-view-tag">[ DATA_LOG ]</span>
          <h2 className="cyber-title">{nota.titulo || "SIN_TÍTULO.DAT"}</h2>
        </div>

        {/* Contenido Completo */}
        <div className="cyber-view-body">
          <p className="cyber-text-full">{nota.contenido || "SIN_CONTENIDO"}</p>
        </div>
        <hr />
        <div className="cyber-status-text">
          <b>{`${dia}/${mes}/${anio} ${horas}:${minutos} `}</b>
        </div>
      </div>
    </div>
  );
}
/**
 *   <div className="cyber-timestamp">
            <p>REGISTRO: {`${dia}/${mes}/${anio}`}</p>
            <p>HORA: {`${horas}:${minutos} HRS`}</p>
          </div>
 */
export default ViewModalNota;
