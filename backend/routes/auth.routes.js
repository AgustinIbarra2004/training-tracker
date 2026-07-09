const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const pool = require("../db");

const router = express.Router();

router.post("/api/register", async (req, res) => {
  try {
    const { nombre, email, password } = req.body;

    if (!nombre || !email || !password) {
      return res.status(400).json({ mensaje: "Faltan datos" });
    }

    const existeUsuario = await pool.query(
      "SELECT * FROM usuarios WHERE email = $1",
      [email]
    );

    if (existeUsuario.rows.length > 0) {
      return res.status(400).json({ mensaje: "El email ya está registrado" });
    }

    const passwordHasheada = await bcrypt.hash(password, 10);

    const nuevoUsuario = await pool.query(
      `INSERT INTO usuarios (nombre, email, password)
       VALUES ($1, $2, $3)
       RETURNING id, nombre, email`,
      [nombre, email, passwordHasheada]
    );

    res.status(201).json(nuevoUsuario.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error en el servidor" });
  }
});

router.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const usuario = await pool.query(
      "SELECT * FROM usuarios WHERE email = $1",
      [email]
    );

    if (usuario.rows.length === 0) {
      return res.status(400).json({ mensaje: "Email o contraseña incorrectos" });
    }

    const usuarioEncontrado = usuario.rows[0];

    const passwordCorrecta = await bcrypt.compare(
      password,
      usuarioEncontrado.password
    );

    if (!passwordCorrecta) {
      return res.status(400).json({ mensaje: "Email o contraseña incorrectos" });
    }

    const token = jwt.sign(
      { id: usuarioEncontrado.id },
      "clave_secreta_temporal",
      { expiresIn: "7d" }
    );

    res.json({
      token,
      usuario: {
        id: usuarioEncontrado.id,
        nombre: usuarioEncontrado.nombre,
        email: usuarioEncontrado.email
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error en el servidor" });
  }
});

module.exports = router;