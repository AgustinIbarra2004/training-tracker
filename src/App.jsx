import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import NuevoEntrenamiento from "./pages/NuevoEntrenamiento";
import Historial from "./pages/Historial";
import DetalleEntrenamiento from "./pages/DetalleEntrenamiento";
import Perfil from "./pages/Perfil";
import EditarEntrenamiento from "./pages/EditarEntrenamiento";
import BottomNav from "./components/BottomNav";

import "./App.css";

function App() {
  const [usuario, setUsuario] = useState(() => {
  const usuarioGuardado = localStorage.getItem("usuario");

  return usuarioGuardado
    ? JSON.parse(usuarioGuardado)
    : null;
});
  const [entrenamientos, setEntrenamientos] = useState([]);

  useEffect(() => {
  async function cargarEntrenamientos() {
    try {
      const token = localStorage.getItem("token");

      console.log("TOKEN:", token);

      const respuesta = await fetch("http://localhost:3000/api/entrenamientos", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      console.log("STATUS:", respuesta.status);

      const datos = await respuesta.json();

      console.log("DATOS:", datos);

      if (!respuesta.ok) {
        return;
      }

      setEntrenamientos(datos);
    } catch (error) {
      console.log(error);
    }
  }

  if (usuario) {
    cargarEntrenamientos();
  }
}, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route
  path="/login"
  element={
    usuario
      ? <Navigate to="/" />
      : <Login setUsuario={setUsuario} />
  }
/>
        <Route path="/register" element={<Register />} />

        <Route
          path="/"
          element={
            usuario ? (
              <Dashboard entrenamientos={entrenamientos} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route
          path="/nuevo"
          element={
            usuario ? (
              <NuevoEntrenamiento
                entrenamientos={entrenamientos}
                setEntrenamientos={setEntrenamientos}
              />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route
          path="/historial"
          element={
            usuario ? (
              <Historial entrenamientos={entrenamientos} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route
          path="/entrenamiento/:id"
          element={
            usuario ? (
              <DetalleEntrenamiento
                entrenamientos={entrenamientos}
                setEntrenamientos={setEntrenamientos}
              />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route
          path="/editar/:id"
          element={
            usuario ? (
              <EditarEntrenamiento
                entrenamientos={entrenamientos}
                setEntrenamientos={setEntrenamientos}
              />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route
          path="/perfil"
          element={usuario ? <Perfil /> : <Navigate to="/login" />}
        />
      </Routes>

      {usuario && <BottomNav />}
    </BrowserRouter>
  );
}

export default App;