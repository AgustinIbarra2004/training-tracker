import { useState } from "react";
import { useNavigate } from "react-router-dom";

function NuevoEntrenamiento({ entrenamientos, setEntrenamientos }) {
  const navigate = useNavigate();

  const [tipo, setTipo] = useState("");
  const [duracion, setDuracion] = useState("");
  const [fecha, setFecha] = useState("");
  const [notas, setNotas] = useState("");

async function guardarEntrenamiento() {
  if (!tipo || !duracion || !fecha) {
    alert("Completá tipo, duración y fecha");
    return;
  }

  if (Number(duracion) <= 0) {
    alert("La duración debe ser mayor a 0");
    return;
  }

  const token = localStorage.getItem("token");

  const nuevoEntrenamiento = {
    tipo,
    duracion: Number(duracion),
    fecha,
    notas
  };

  const respuesta = await fetch(
    "http://localhost:3000/api/entrenamientos",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(nuevoEntrenamiento)
    }
  );

  const datos = await respuesta.json();

  if (!respuesta.ok) {
    alert(datos.mensaje || "Error al crear entrenamiento");
    return;
  }

  setEntrenamientos([datos, ...entrenamientos]);

  navigate("/historial");
}

return (
  <div className="page">
    <div className="card">
      <h2>Nuevo Entrenamiento</h2>

      <div className="form-row">
        <div className="form-group">
          <label>Tipo</label>
          <select
            value={tipo}
            onChange={(event) => setTipo(event.target.value)}
          >
            <option value="">Seleccionar</option>
            <option value="BJJ">BJJ</option>
            <option value="Gym">Gym</option>
            <option value="Running">Running</option>
            <option value="Otro">Otro</option>
          </select>
        </div>

        <div className="form-group">
          <label>Duración</label>
          <input
            type="number"
            value={duracion}
            onChange={(event) => setDuracion(event.target.value)}
          />
        </div>
      </div>
      <div className="form-group">
        <label>Fecha</label>

        <input
          type="date"
          value={fecha}
          onChange={(event) => setFecha(event.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Notas</label>

        <textarea
          value={notas}
          onChange={(event) => setNotas(event.target.value)}
        />
      </div>

      <button className="primary" onClick={guardarEntrenamiento}>
        Guardar
      </button>
    </div>
  </div>
);
}

export default NuevoEntrenamiento;