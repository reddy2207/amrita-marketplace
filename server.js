const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./backend/config/db'); // Ensure this path is correct relative to server.js

// 1. Import Routes
const authRoutes = require('./backend/routes/authRoutes');
const productRoutes = require('./backend/routes/productRoutes');

const app = express();

// 2. Middleware (MUST be above routes)
app.use(cors());
app.use(express.json()); // Essential for parsing JSON from React
app.use(express.urlencoded({ extended: true })); 

// 3. Database Connection
connectDB();

// 4. Use Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);

// 5. Root Route
app.get('/', (req, res) => {
  res.send('Amrita Backend is running...');
});

// 6. Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));