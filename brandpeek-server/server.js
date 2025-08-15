const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.log('❌ MongoDB Error:', err));

// Import Model
const Brand = require('./models/Brand');

// Test route - Add brand
app.post('/api/brands', async (req, res) => {
  try {
    const brand = new Brand(req.body);
    const savedBrand = await brand.save();
    res.json(savedBrand);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Test route - Get all brands
app.get('/api/brands', async (req, res) => {
  try {
    const brands = await Brand.find();
    res.json(brands);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
app.get("/api/test", (req, res) => {
  console.log("Frontend called /api/test");
  res.json({ message: "Backend is connected ✅" });
});


app.listen(5000, () => console.log('🚀 Server running on port 5000'));
