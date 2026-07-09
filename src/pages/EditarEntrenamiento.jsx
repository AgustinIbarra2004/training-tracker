import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

function EditarEntrenamiento({ entrenamientos, setEntrenamientos }) {
  const params = useParams();
  const navigate = useNavigate();

  const entrenamiento = entrenamientos.find((entrenamiento) => {
    return entrenamiento.id === Number(params.id);
  });

  if (!entrenamiento) {
  return (
    <div className="page">
      <p>Entrenamiento no encontrado</p>
    </div>
  );
}
  const [tipo, setTipo] = useState(entrenamiento.tipo);
  const [duracion, setDuracion] = useState(entrenamiento.duracion);
  const [fecha, setFecha] = useState(entrenamiento.fecha.split("T")[0]);
  const [notas, setNotas] = useState(entrenamiento.notas);

async function guardarCambios() {
  if (!tipo || !duracion || !fecha) {
    alert("Completá tipo, duración y fecha");
    return;
  }

  const token = localStorage.getItem("token");

  const entrenamientoActualizado = {
    tipo,
    duracion: Number(duracion),
    fecha,
    notas
  };

  const respuesta = await fetch(
    `http://localhost:3000/api/entrenamientos/${params.id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(entrenamientoActualizado)
    }
  );

  const datos = await respuesta.json();

  if (!respuesta.ok) {
    alert(datos.mensaje || "Error al editar entrenamiento");
    return;
  }

  setEntrenamientos(
    entrenamientos.map((entrenamiento) =>
      entrenamiento.id === datos.id ? datos : entrenamiento
    )
  );

  navigate("/historial");
}

  return (
    <div className="page">
      <div className="card form-card">
        <h2>Editar Entrenamiento</h2>

        <div className="form-row">
          <div className="form-group tipo">
            <label>Tipo</label>

            <select
              value={tipo}
              onChange={(event) => setTipo(event.target.value)}
            >
              <option value="BJJ">BJJ</option>
              <option value="Gym">Gym</option>
              <option value="Running">Running</option>
              <option value="Bachata">Bachata</option>
              <option value="Otro">Otro</option>
            </select>
          </div>

          <div className="form-group duracion">
            <label>Duración</label>

            <input
              type="number"
              value={duracion}
              onChange={(event) => setDuracion(event.target.value)}
            />
          </div>
        </div>

        <label>Fecha</label>

        <input
          type="date"
          value={fecha}
          onChange={(event) => setFecha(event.target.value)}
        />

        <label>Notas</label>

        <textarea
          value={notas}
          onChange={(event) => setNotas(event.target.value)}
        />

        <button
          className="primary"
          onClick={guardarCambios}
        >
          Guardar cambios
        </button>
      </div>
    </div>
)
};

export default EditarEntrenamiento;