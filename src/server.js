import express from "express";
import cors from "cors";
import seleccionRoutes from "./routes/seleccionRoutes.js";
import jugadorRoutes from "./routes/jugadorRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("🚀 API Panini 2026 funcionando correctamente!");
});

// Rutas
app.use("/selecciones", seleccionRoutes);
app.use("/jugadores", jugadorRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
