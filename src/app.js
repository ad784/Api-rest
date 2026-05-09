const express = require('express');
const helmet = require('helmet');
const mongoSanitize = require('express-mongo-sanitize');
const rateLimit = require('express-rate-limit');

const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// ─── Segurança ────────────────────────────────────────────────
// Define cabeçalhos HTTP seguros
app.use(helmet());

// Rate limiting: máximo 100 requisições por 15 minutos por IP
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: {
    status: 'error',
    message: 'Muitas requisições deste IP. Tente novamente em 15 minutos.',
  },
});
app.use('/api', limiter);

// Sanitização: bloqueia chaves com $ e . nos inputs (NoSQL Injection)
app.use(mongoSanitize());

// ─── Parser ───────────────────────────────────────────────────
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));

// ─── Rotas ───────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({
    status: 'success',
    message: '🛍️ API Catálogo de Produtos v1.0',
    docs: '/api/v1',
  });
});

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/products', productRoutes);

// Rota não encontrada
app.all('*', (req, res) => {
  res.status(404).json({
    status: 'error',
    message: `Rota ${req.originalUrl} não encontrada.`,
  });
});

// ─── Error Handler Global ────────────────────────────────────
app.use(errorHandler);

module.exports = app;
