const express = require("express");
const cors = require("cors");

const entrenamientosRoutes = require("./routes/entrenamientos.routes");
const authRoutes = require("./routes/auth.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use(entrenamientosRoutes);

app.use(authRoutes);
app.listen(3000, () => {
  console.log("Servidor corriendo en puerto 3000");
});