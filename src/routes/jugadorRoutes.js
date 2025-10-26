import express from "express";
import supabase from "../db.js";

const router = express.Router();

// 🔹 Endpoint base
router.get("/", async (req, res) => {
  try {
    const { data, error } = await supabase.from("jugador").select("*");
    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 🔹 Obtener todos los jugadores de una selección específica
router.get("/seleccion/:id", async (req, res) => {
  const id = Number(req.params.id);
  try {
    const { data, error } = await supabase
      .from("jugador")
      .select("*")
      .eq("seleccion_id", id);
    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 🔹 Obtener un jugador por su ID
router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);
  try {
    const { data, error } = await supabase
      .from("jugador")
      .select("*")
      .eq("id", id)
      .maybeSingle();
    if (error) throw error;
    if (!data) return res.status(404).json({ message: "Jugador no encontrado" });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 🔹 Crear un nuevo jugador
router.post("/", async (req, res) => {
  const {
    nombre,
    edad,
    seleccion_id,
    url_imagen,
    posicion,
    dribling,
    velocidad,
    regate,
    tiro,
    pase,
    defensa,
  } = req.body;

  const payload = {
    nombre,
    edad,
    seleccion_id,
    url_imagen,
    posicion,
    dribling,
    velocidad,
    regate,
    tiro,
    pase,
    defensa,
  };

  try {
    const { data, error } = await supabase.from("jugador").insert([payload]).select();
    if (error) throw error;
    res.status(201).json(data[0]);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;

