const express = require("express");
const productRoutes = require("./routes/product.routes");
const sequelize = require("./config/database");

const app = express();
app.use(express.json());

app.get("/api/health", async (_req, res) => {
  try {
    await sequelize.authenticate();
    res.status(200).json({
      status: "ok",
      message: "Products API is running",
      database: "connected"
    });
  } catch (_error) {
    res.status(503).json({
      status: "error",
      message: "API running but database unavailable",
      database: "disconnected"
    });
  }
});

app.use("/api/products", productRoutes);

app.use((_req, res) => {
  res.status(404).json({ message: "Ruta no encontrada" });
});

app.use((error, _req, res, _next) => {
  console.error(error);
  if (error.name === "SequelizeValidationError" || error.name === "SequelizeDatabaseError") {
    return res.status(400).json({
      message: "Datos inválidos",
      errors: error.errors?.map(item => item.message) || [error.message]
    });
  }
  return res.status(500).json({ message: "Error interno del servidor" });
});

module.exports = app;
