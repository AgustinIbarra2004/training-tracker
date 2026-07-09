import { Link } from "react-router-dom";
import formatearFecha from "../utils/formatearFecha";

function Dashboard({ entrenamientos }) {
const ultimoEntrenamiento = entrenamientos[0];

if (entrenamientos.length === 0) {
  return <p>Cargando entrenamientos...</p>;
}

const totalMinutos = entrenamientos.reduce((acumulador, entrenamiento) =>
{ return acumulador + entrenamiento.duracion; }, 0);

const horas = Math.floor(totalMinutos / 60); const minutos = totalMinutos % 60;
return (
  <div className="page">
    <h1>Training Tracker</h1>
    <h2>Dashboard</h2>

    <div className="card">
      <p>Entrenamientos: {entrenamientos.length}</p>
      <p>Minutos totales: {totalMinutos}</p>
      <p>Horas entrenadas: {horas} h {minutos} min</p>
    </div>

    <div className="card">
      <h3>Último entrenamiento</h3>
      <p>Tipo: {ultimoEntrenamiento.tipo}</p>
      <p>Fecha: {formatearFecha(ultimoEntrenamiento.fecha)}</p>
    </div>
  </div>
);
}

export default Dashboard;