import { useState } from "react";
import { loginUser } from "../../services/auth.service";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await loginUser({ email, password });

    if (response.token) {
      localStorage.setItem("tkn", response.token);
      navigate("/dashboard");
    }
    console.log(response);
  };

  return (
    <div className="min-h-screen w-full flex items-start justify-center p-4">
      <div className="cyber-card cyber-modal">
        <h1 className="cyber-title text-center text-2xl">
          [ NOTAS // ACCESO ]
        </h1>

        <p className="cyber-text text-center mb-6 text-xs uppercase tracking-widest">
          &gt; Inicia sesión para continuar
        </p>

        <form onSubmit={handleSubmit} className="cyber-form">
          <div className="cyber-form-group">
            <label className="cyber-label">
              / USUARIO _
            </label>
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ingresá tu email..."
              className="cyber-input"
              required
            />
          </div>

          <div className="cyber-form-group">
            <label className="cyber-label">
              / CONTRASEÑA _
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="ingresá tu contraseña..."
              className="cyber-input"
              required
            />
          </div>

          <div className="cyber-modal-actions mt-4">
            <button
              type="submit"
              className="cyber-btn cyber-btn-edit w-full py-3 font-bold uppercase tracking-wider"
            >
              [ ACCEDER AL SISTEMA ]
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;