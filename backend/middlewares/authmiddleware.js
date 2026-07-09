const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ mensaje: "Token no enviado" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const usuario = jwt.verify(token, "clave_secreta_temporal");

    req.usuario = usuario;

    next();
  } catch (error) {
    return res.status(401).json({ mensaje: "Token inválido" });
  }
}

module.exports = authMiddleware;