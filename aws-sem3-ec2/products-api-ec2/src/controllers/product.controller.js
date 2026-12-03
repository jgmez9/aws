const Product = require("../models/product.model");

const createProduct = async (req, res, next) => {
  try {
    const { name, description, price, stock } = req.body;
    if (!name || price === undefined) {
      return res.status(400).json({ message: "name y price son obligatorios" });
    }
    const product = await Product.create({ name, description, price, stock });
    return res.status(201).json({ message: "Producto creado", data: product });
  } catch (error) {
    next(error);
  }
};

const getProducts = async (_req, res, next) => {
  try {
    const products = await Product.findAll({ order: [["id", "ASC"]] });
    return res.status(200).json({ count: products.length, data: products });
  } catch (error) {
    next(error);
  }
};

const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ message: "Producto no encontrado" });
    return res.status(200).json({ data: product });
  } catch (error) {
    next(error);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ message: "Producto no encontrado" });
    const allowed = ["name", "description", "price", "stock"];
    const changes = Object.fromEntries(
      Object.entries(req.body).filter(([key]) => allowed.includes(key))
    );
    await product.update(changes);
    return res.status(200).json({ message: "Producto actualizado", data: product });
  } catch (error) {
    next(error);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ message: "Producto no encontrado" });
    await product.destroy();
    return res.status(200).json({ message: "Producto eliminado" });
  } catch (error) {
    next(error);
  }
};

module.exports = { createProduct, getProducts, getProductById, updateProduct, deleteProduct };
