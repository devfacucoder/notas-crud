function Comfirm({ onRun,onCancel }) {
  return (
    <div className="cyber-overlay">
      <div className="cyber-card cyber-modal">
        <h3 className="cyber-text text-1xl">hola</h3>
        <div className="flexs">
          <button onClick={()=>{
            onCancel()
          }} className="cyber-btn">Cancelar</button>
          <button
            className="cyber-btn cyber-btn-delete"
            onClick={() => {
              onRun();
            }}
          >
            Comfirmar
          </button>
        </div>
      </div>
    </div>
  );
}

export default Comfirm;
