import { Link } from "react-router-dom";
import formatearFecha from "../utils/formatearFecha";
function Historial({ entrenamientos }) {

  return (
    <div className="page">
      <h1>Historial</h1>

      {entrenamientos.map((entrenamiento) => {
        return (
          <Link
            key={entrenamiento.id}
            to={"/entrenamiento/" + entrenamiento.id}
            className="history-card"
          >
            <div>
              <h3>{entrenamiento.tipo}</h3>
              <p>{formatearFecha(entrenamiento.fecha)}</p>
            </div>

            <strong>{entrenamiento.duracion} min</strong>
          </Link>
        );
      })}
    </div>
  );
}

export default Historial;