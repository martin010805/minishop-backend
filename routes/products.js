console.log("📦 Rutas de productos cargadas");

const express = require("express");
const Product = require("../models/Product");

const router = express.Router();

// Crear producto
router.post("/", async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Obtener productos
router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

module.exports = router;

// Editar producto
router.put("/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(product);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});


// Eliminar producto
router.delete("/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Producto eliminado 🗑️" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});






