import { useParams, Link, useNavigate } from "react-router-dom";
import formatearFecha from "../utils/formatearFecha";
function DetalleEntrenamiento({ entrenamientos, setEntrenamientos }) {
  const navigate = useNavigate();
  const params = useParams();
async function borrarEntrenamiento() {
  await fetch(`http://localhost:3000/api/entrenamientos/${params.id}`, {
    method: "DELETE"
  });

  const entrenamientosFiltrados = entrenamientos.filter((entrenamiento) => {
    return entrenamiento.id !== Number(params.id);
  });

  setEntrenamientos(entrenamientosFiltrados);

  navigate("/historial");
}


  const entrenamiento = entrenamientos.find(
    (entrenamiento) => entrenamiento.id === Number(params.id)
  );
if (!entrenamiento) {
      return <p>Entrenamiento no encontrado</p>;
}
  return (
  <div className="page">
    <div className="card detail-card">
      <h2>Detalle Entrenamiento</h2>

      <div className="detail-row">
        <span>Tipo</span>
        <strong>{entrenamiento.tipo}</strong>
      </div>

      <div className="detail-row">
        <span>Fecha</span>
        <strong>{formatearFecha(entrenamiento.fecha)}</strong>
      </div>

      <div className="detail-row">
        <span>Duración</span>
        <strong>{entrenamiento.duracion} min</strong>
      </div>

      <div>
        <span>Notas</span>
        <p>{entrenamiento.notas}</p>
      </div>

      <Link to={"/editar/" + entrenamiento.id}>
        <button className="primary">Editar</button>
      </Link>

      <button className="danger" onClick={borrarEntrenamiento}>
        Borrar
      </button>

      <Link to="/historial">
        <button className="secondary">Volver</button>
      </Link>
    </div>
  </div>
);
}

export default DetalleEntrenamiento;