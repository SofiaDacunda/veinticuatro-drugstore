const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors()); // Permitir que el frontend se conecte
app.use(express.json()); // Permitir leer JSON desde peticiones POST

// 🛍️ Productos simulados
const productos = [
  { id: 1, nombre: "Papas Lays", precio: 7500, categoria: "snack" },
  { id: 2, nombre: "Coca-Cola 500ml", precio: 1500, categoria: "bebida" },
  { id: 3, nombre: "Alfajor Gula Negro", precio: 1500, categoria: "golosinas" },
  // Podés seguir sumando...
];

// 📦 Ruta GET: enviar productos al frontend
app.get("/productos", (req, res) => {
  res.json(productos);
});

// 🧾 Ruta POST: recibir pedidos del frontend
app.post("/pedido", (req, res) => {
  const pedido = req.body;
  console.log("Pedido recibido:", pedido);
  res.json({ mensaje: "¡Pedido procesado exitosamente!" });
});

app.listen(PORT, () => {
  console.log(`Servidor activo en http://localhost:${PORT}`);
});
