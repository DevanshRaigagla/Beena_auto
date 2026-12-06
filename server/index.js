const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// ── Middleware ────────────────────────────────────────────────────────────
const ALLOWED_ORIGINS = [
  'https://beena-auto.vercel.app',
  'http://localhost:5173',
  'http://localhost:3000',
];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || ALLOWED_ORIGINS.includes(origin) || /^https:\/\/beena-auto[a-z0-9-]*\.vercel\.app$/.test(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
}));
app.use(express.json({ limit: '5mb' }));

// ── Database (PostgreSQL - connects & initialises tables) ─────────────────
require('./config/db');

// ── Routes ────────────────────────────────────────────────────────────────
const productRoutes = require('./routes/productRoutes');
const inquiryRoutes = require('./routes/inquiryRoutes');
const chatRoutes = require('./routes/chatRoutes');

app.use('/api/products', productRoutes);
app.use('/api/inquiries', inquiryRoutes);
app.use('/api/chat', chatRoutes);

app.get('/', (req, res) => {
  res.send('Beena Auto API is running...');
});

// ── Start server (skip when imported as Vercel serverless function) ────────
if (require.main === module) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
  });
}

module.exports = app; // For Vercel
