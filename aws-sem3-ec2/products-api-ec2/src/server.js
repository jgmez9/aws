require("dotenv").config();

const app = require("./app");
const sequelize = require("./config/database");
require("./models/product.model");

const PORT = Number(process.env.PORT || 3000);

async function start() {
  try {
    await sequelize.authenticate();
    console.log("Conexión con PostgreSQL establecida");
    await sequelize.sync();
    console.log("Modelos sincronizados");
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Products API escuchando en el puerto ${PORT}`);
    });
  } catch (error) {
    console.error("No fue posible iniciar la aplicación:", error.message);
    process.exit(1);
  }
}

start();
