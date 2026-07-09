const express = require("express");
const router = express.Router();
const pool = require("../db");
const authMiddleware = require("../middlewares/authMiddleware");


router.get("/api/entrenamientos", authMiddleware, async (req, res) => {
  const resultado = await pool.query(
    "SELECT * FROM entrenamientos WHERE usuario_id = $1 ORDER BY fecha DESC",
    [req.usuario.id]
  );

  res.json(resultado.rows);
});
router.post("/api/entrenamientos", authMiddleware, async (req, res) => {
  try {
    const { tipo, duracion, fecha, notas } = req.body;

    if (!tipo || !duracion || !fecha) {
      return res.status(400).json({
        mensaje: "Tipo, duración y fecha son obligatorios"
      });
    }

    if (Number(duracion) <= 0) {
      return res.status(400).json({
        mensaje: "La duración debe ser mayor a 0"
      });
    }

    const resultado = await pool.query(
      `INSERT INTO entrenamientos (tipo, duracion, fecha, notas, usuario_id)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [tipo, duracion, fecha, notas, req.usuario.id]
    );

    res.status(201).json(resultado.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error en el servidor" });
  }
});
router.put("/api/entrenamientos/:id", authMiddleware, async (req, res) => {
  const { id } = req.params;
  const { tipo, duracion, fecha, notas } = req.body;

  if (!tipo || !duracion || !fecha) {
  return res.status(400).json({
    mensaje: "Tipo, duración y fecha son obligatorios"
  });
}
if (Number(duracion) <= 0) {
  return res.status(400).json({
    mensaje: "La duración debe ser mayor a 0"
  });
}
  const resultado = await pool.query(
    `UPDATE entrenamientos
     SET tipo = $1, duracion = $2, fecha = $3, notas = $4
     WHERE id = $5 AND usuario_id = $6
     RETURNING *`,
    [tipo, duracion, fecha, notas, id, req.usuario.id]
  );

  res.json(resultado.rows[0]);
});


module.exports = router;