import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen w-full flex items-start justify-center p-4">
      <div className="cyber-card cyber-modal max-w-lg text-center">
        {/* Banner superior de estado del terminal */}
        <div className="cyber-header-status justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="cyber-status-dot"></span>
            <span className="cyber-status-text">SISTEMA_ONLINE // NODE_01</span>
          </div>
          <span className="cyber-version">v2.0.26</span>
        </div>

        {/* Título y descripción */}
        <div className="space-y-3 mb-8">
          <h1 className="cyber-title text-3xl tracking-widest">
            CYBER // NOTES
          </h1>
          <p className="cyber-text text-sm">
            &gt; Plataforma para guardar Notas.
          </p>
        </div>

        {/* Acciones principales */}
        <div className="flex flex-col gap-4">
          <Link
            to="/auth/login"
            className="cyber-btn cyber-btn-edit w-full py-3 text-center font-bold tracking-wider uppercase block"
          >
            [ 01 // INICIAR SESIÓN ]
          </Link>

          <Link
            to="/auth/register"
            className="cyber-btn w-full py-3 text-center font-bold tracking-wider uppercase block hover:bg-[#00ffcc] hover:text-[#0d0f12]"
          >
            [ 02 // CREAR CUENTA ]
          </Link>

          <Link
            to="/dashboard"
            className="cyber-btn cyber-btn-delete w-full py-2 text-center text-xs tracking-widest uppercase block mt-2 opacity-80 hover:opacity-100"
          >
            &gt; PANEL DE CONTROL (DASHBOARD)
          </Link>
        </div>

        {/* Pie de página cyberpunk */}
        <div className="cyber-footer mt-8">
          <div className="cyber-timestamp w-full text-center">
            <p className="text-[10px] tracking-widest text-[#a3e6dc]">
              CONEXIÓN SEGURA // PROTOCOLO TLS-1.3
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;