import {Link} from "react-router-dom"
function Header() {
  return (
    <header className="cyber-header">
      <div className="cyber-header-brand">
        <h1 className="cyber-header-title">
          <Link to={"/"}>
          <span className="cyber-glitch-text">NotaLand</span>
          </Link>
          <span className="cyber-version">v1.0</span>
        </h1>
      </div>

      <div className="cyber-header-status">
        <span className="cyber-status-dot"></span>
        <span className="cyber-status-text">SYS_ONLINE</span>
      </div>
    </header>
  );
}

export default Header;