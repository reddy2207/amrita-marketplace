const express = require('express');
const router = express.Router();
const { 
  createProduct, 
  getProducts, 
  updateProduct, 
  deleteProduct, 
  getMyProducts,
  getProductById 
} = require('../controllers/productController');
const { protect } = require('../middleware/authMiddleware');

// --- PUBLIC ROUTES ---
router.get('/', getProducts);
router.get('/:id', getProductById); 
router.post('/', createProduct); 

// --- PROTECTED ROUTES ---
router.get('/myproducts', protect, getMyProducts); 
router.put('/:id', protect, updateProduct);      
router.delete('/:id', protect, deleteProduct);   

module.exports = router;