import CardNotes from "../components/layout/CardNote";
import { getListNotas, deleteNota } from "../services/notas.service";
import { useEffect, useState, createContext } from "react";
import ViewModalNota from "../components/layout/ViewModalNota";
import ModalCreateNota from "../components/forms/ModalCreateNota";
import ModalEditNota from "../components/layout/ModalEditNota";
import Comfirm from "../components/layout/Comfirm";

export const ctxNotas = createContext();

function DashBoard() {
  const [listNotas, setListNotas] = useState([]);
  const [viewModalCreateNota, setViewModalCreateNota] = useState(false);
  const [notas, setNotas] = useState({
    notasSavesCtx: [],
    notaViewde: null,
    viewModal: false,
    notaForDelete: null,
    viewModalDeleteNota: false,
    notaForEdit: null,
    viewModalEditNota: false,
  });

  const handleDeleteNota = async () => {
    if (notas.notaForDelete != null) {
      // Obtenemos el ID exacto (si notaForDelete es un objeto o directamente un ID)
      const targetId = typeof notas.notaForDelete === 'object' ? notas.notaForDelete.id : notas.notaForDelete;

      try {
        // 1. Eliminación en servidor/servicio
        await deleteNota(targetId);

        // 2. Filtrar lista local en listNotas (lo que se renderiza en la pantalla)
        //setListNotas((prev) => prev.filter((e) => e.id !== targetId));

        // 3. Filtrar en el estado del contexto y cerrar el modal
        setNotas((prev) => ({
          ...prev,
          notasSavesCtx: prev.notasSavesCtx.filter((e) => e.id !== targetId),
          notaForDelete: null,
          viewModalDeleteNota: false,
        }));
      } catch (error) {
        console.error("Error al eliminar la nota:", error);
      }
    }
  };

  useEffect(() => {
    const handleGetListNotas = async () => {
      const data = await getListNotas();
      setNotas((prev) => ({ ...prev, notasSavesCtx: data.notas }));
      //setListNotas(data.notas);
    };
    handleGetListNotas();
  }, []);

  return (
    <ctxNotas.Provider value={[notas, setNotas]}>
      <div className="w-full flex flex-col items-center justify-center gap-2">
        {viewModalCreateNota ? (
          <ModalCreateNota onClose={setViewModalCreateNota} />
        ) : null}
        {notas.viewModal ? <ViewModalNota /> : null}
        {notas.viewModalDeleteNota ? (
          <Comfirm
            onCancel={() => {
              setNotas((prev) => ({ ...prev, viewModalDeleteNota: false }));
            }}
            onRun={handleDeleteNota}
          />
        ) : null}
        {notas.viewModalEditNota ? <ModalEditNota /> : null}
        
        <button
          onClick={() => {
            setViewModalCreateNota(true);
          }}
          className="cyber-btn cyber-btn-edit w-[120px]"
        >
          Crear Nota
        </button>

        <ul className="w-full gap-4 flex flex-wrap items-center justify-center">
          {notas.notasSavesCtx.map((e) => (
            <CardNotes
              key={e.id}
              contenido={e.contenido}
              titulo={e.titulo}
              idNota={e.id}
              fechaCreacion={e.createdAt}
            />
          ))}
        </ul>
      </div>
    </ctxNotas.Provider>
  );
}

export default DashBoard