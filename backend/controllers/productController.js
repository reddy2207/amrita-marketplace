const Product = require('../models/Product');

// @desc    Create a new product
exports.createProduct = async (req, res) => {
  try {
    // This log is vital—check your VS Code terminal for this!
    console.log("📦 DEBUG: Data reaching backend ->", req.body);

    const { 
      title, category, description, price, 
      condition, studentName, studentYear, contactNumber 
    } = req.body;

    const product = await Product.create({
      title,
      category,
      description,
      price: Number(price),
      condition,
      studentName,
      studentYear,
      contactNumber,
      owner: req.user ? req.user.id : null 
    });

    res.status(201).json(product);
  } catch (error) {
    console.error("❌ Controller Error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Ensure ALL other functions use "exports."
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find({}).populate('owner', 'name email');
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Invalid ID" });
  }
};

exports.getMyProducts = async (req, res) => {
  try {
    const products = await Product.find({ owner: req.user.id });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};