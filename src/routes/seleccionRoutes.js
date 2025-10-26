import express from "express";
import supabase from "../db.js";

const router = express.Router();

// Obtener todas las selecciones
router.get("/", async (req, res) => {
  const { data, error } = await supabase.from("seleccion").select("*").order("id");
  if (error) return res.status(400).json({ error });
  res.json(data);
});

// Obtener una selección por id
router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { data, error } = await supabase.from("seleccion").select("*").eq("id", id).maybeSingle();
  if (error) return res.status(400).json({ error });
  if (!data) return res.status(404).json({ message: "Selección no encontrada" });
  res.json(data);
});

// Crear selección
router.post("/", async (req, res) => {
  const { pais, confederacion, campeonatos, escudo_url } = req.body;
  const { data, error } = await supabase.from("seleccion").insert([{ pais, confederacion, campeonatos, escudo_url }]);
  if (error) return res.status(400).json({ error });
  res.status(201).json(data[0]);
});

export default router;
