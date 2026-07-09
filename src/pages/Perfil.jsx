import { useNavigate } from "react-router-dom";

function Perfil() {
  const navigate = useNavigate();
  const usuario = {
    nombre: "Agustín",
    email: "agustin@email.com",
    peso: 75,
    objetivo: "Mejorar rendimiento en BJJ y gym",
    fechaRegistro: "2026-07-04"
  };

  function cerrarSesion() {
  localStorage.removeItem("usuario");
  localStorage.removeItem("token");

  navigate("/login");

  window.location.reload();
}
  return (
    <div className="page">
      <div className="card">
        <h1>Perfil</h1>

        <p><strong>Nombre:</strong> {usuario.nombre}</p>
        <p><strong>Email:</strong> {usuario.email}</p>
        <p><strong>Peso actual:</strong> {usuario.peso} kg</p>
        <p><strong>Objetivo:</strong> {usuario.objetivo}</p>
        <p><strong>Fecha de registro:</strong> {usuario.fechaRegistro}</p>

        <button className="primary">Editar perfil</button>
        <button onClick={cerrarSesion}>
        Cerrar sesión
        </button>
      </div>
    </div>
  );
}

export default Perfil;