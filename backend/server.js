require('dotenv').config();
const express = require('express');
const corsMiddleware = require('./middlewares/corsMiddleware');
const rateLimiter = require('./middlewares/rateLimiter');
const { errorHandler, notFound } = require('./middlewares/errorHandler');
const coinRoutes = require('./routes/coinRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(corsMiddleware);
app.use(express.json());
app.use('/api', rateLimiter);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', serveur: 'CryptoScope Proxy', date: new Date().toISOString() });
});

app.use('/api', coinRoutes);
app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`✅ Backend lancé sur http://localhost:${PORT}`);
  console.log(`🪙  Coins  : http://localhost:${PORT}/api/coins`);
  console.log(`📤 Export : http://localhost:${PORT}/api/export`);
});