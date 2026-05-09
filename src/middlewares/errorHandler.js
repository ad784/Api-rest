// Middleware global de tratamento de erros
const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Erro interno do servidor.';

  // Erro de ID inválido no MongoDB
  if (err.name === 'CastError') {
    statusCode = 400;
    message = `ID inválido: ${err.value}`;
  }

  // Campo único duplicado (ex: e-mail já cadastrado)
  if (err.code === 11000) {
    statusCode = 409;
    const field = Object.keys(err.keyValue)[0];
    message = `O valor do campo '${field}' já está em uso.`;
  }

  // Erros de validação do Mongoose
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((e) => e.message)
      .join(' | ');
  }

  // Token JWT inválido
  if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Token inválido. Faça login novamente.';
  }

  res.status(statusCode).json({
    status: 'error',
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

module.exports = errorHandler;
