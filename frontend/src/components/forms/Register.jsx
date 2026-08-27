import { useState } from "react";
import { Link } from "react-router-dom";
import { registerUser } from "../../services/auth.service";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      console.error("Las contraseñas no coinciden");
      return;
    }

    const data = await registerUser({ email, password });
    console.log(data);
  };

  return (
    <div className="min-h-screen w-full flex items-start justify-center p-4">
      <div className="cyber-card cyber-modal">
        <div className="text-center mb-6">
          <h1 className="cyber-title text-2xl">
            [ REGISTRO // NUEVO USUARIO ]
          </h1>

          <p className="cyber-text text-xs uppercase tracking-widest mt-1">
            &gt; Crea tus credenciales para acceder al sistema
          </p>
        </div>

        <form onSubmit={handleSubmit} className="cyber-form">
          {/* Email */}
          <div className="cyber-form-group">
            <label htmlFor="email" className="cyber-label">
              / EMAIL DE ACCESO _
            </label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ingresá tu email..."
              autoComplete="email"
              className="cyber-input"
              required
            />
          </div>

          {/* Contraseña */}
          <div className="cyber-form-group">
            <label htmlFor="password" className="cyber-label">
              / CREAR CONTRASEÑA _
            </label>

            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="ingresá tu contraseña..."
              autoComplete="new-password"
              className="cyber-input"
              required
            />
          </div>

          {/* Confirmar contraseña */}
          <div className="cyber-form-group">
            <label htmlFor="confirmPassword" className="cyber-label">
              / CONFIRMAR CONTRASEÑA _
            </label>

            <input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="repetí tu contraseña..."
              autoComplete="new-password"
              className="cyber-input"
              required
            />
          </div>

          {/* Botón */}
          <div className="cyber-modal-actions mt-4">
            <button
              type="submit"
              className="cyber-btn cyber-btn-edit w-full py-3 font-bold uppercase tracking-wider"
            >
              [ REGISTRAR IDENTIDAD ]
            </button>
          </div>
        </form>

        <div className="cyber-footer justify-center text-xs">
          <span className="cyber-text text-xs">
            ¿Ya posees credenciales?{" "}
            <Link
              to="/auth/login"
              className="text-[#00ffcc] font-bold hover:underline ml-1"
            >
              &gt; Iniciar sesión
            </Link>
          </span>
        </div>
      </div>
    </div>
  );
}

export default Register;