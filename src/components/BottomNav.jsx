import { Link } from "react-router-dom";

function BottomNav() {
  return (
    <nav className="bottom-nav">
      <Link to="/">Inicio</Link>
      <Link to="/nuevo">Nuevo</Link>
      <Link to="/historial">Historial</Link>
      <Link to="/perfil">Perfil</Link>
    </nav>
  );
}

export default BottomNav;