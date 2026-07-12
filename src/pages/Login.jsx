import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setUsuario }) {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(false);

  async function iniciarSesion(e) {
    e.preventDefault();

    setMensaje("");
    setCargando(true);

    try {
      const respuesta = await fetch(
        "http://localhost:3000/api/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email,
            password
          })
        }
      );

      const datos = await respuesta.json();

      console.log("Respuesta del login:", datos);

      if (!respuesta.ok) {
        setMensaje(datos.mensaje || "No se pudo iniciar sesión");
        return;
      }

      localStorage.setItem("token", datos.token);
      localStorage.setItem(
        "usuario",
        JSON.stringify(datos.usuario)
      );

      setUsuario(datos.usuario);

      navigate("/");
    } catch (error) {
      console.error("Error en login:", error);
      setMensaje("No se pudo conectar con el servidor");
    } finally {
      setCargando(false);
    }
  }

  return (
    <main>
      <h1>Iniciar sesión</h1>

      <form onSubmit={iniciarSesion}>
        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit" disabled={cargando}>
          {cargando ? "Ingresando..." : "Ingresar"}
        </button>

        {mensaje && <p>{mensaje}</p>}
      </form>
    </main>
  );
}

export default Login;