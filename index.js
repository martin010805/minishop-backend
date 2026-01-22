console.log("🧠 ESTE ES MI INDEX REAL:", __filename);

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const productRoutes = require("./routes/products");

const app = express();
app.use(cors()); 
app.use(express.json());

// 🔥 rutas PRIMERO
app.use("/products", productRoutes);

// ruta raíz DESPUÉS
app.get("/", (req, res) => {
  res.send("MiniShop backend vivo 😎");
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("🔥 MongoDB conectado"))
  .catch(err => console.error(err));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Servidor corriendo en el puerto " + PORT);
});

