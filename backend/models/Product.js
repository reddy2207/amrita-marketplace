const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, default: 0 },
  category: { type: String, required: true },
  condition: { type: String, required: true },
  
  // --- NEW FIELDS FOR CAMPUS TRUST ---
  studentName: { type: String, required: true },
  studentYear: { type: String, required: true }, // e.g., "2nd Year"
  contactNumber: { type: String, required: true },
  
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  isAvailable: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Product', productSchema);