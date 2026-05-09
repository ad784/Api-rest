const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'O nome do produto é obrigatório.'],
      trim: true,
      minlength: [2, 'O nome deve ter pelo menos 2 caracteres.'],
      maxlength: [200, 'O nome deve ter no máximo 200 caracteres.'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [2000, 'A descrição deve ter no máximo 2000 caracteres.'],
    },
    price: {
      type: Number,
      required: [true, 'O preço é obrigatório.'],
      min: [0, 'O preço não pode ser negativo.'],
    },
    category: {
      type: String,
      required: [true, 'A categoria é obrigatória.'],
      trim: true,
      lowercase: true,
    },
    stock: {
      type: Number,
      default: 0,
      min: [0, 'O estoque não pode ser negativo.'],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    // Atributos dinâmicos — ponto forte do NoSQL/MongoDB
    // Permite campos como { "voltagem": "110V", "cor": "azul", "tamanho": "G" }
    attributes: {
      type: Map,
      of: String,
      default: {},
    },
    // Tags para busca facilitada
    tags: {
      type: [String],
      default: [],
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

// Índices para melhorar performance de busca
productSchema.index({ name: 'text', description: 'text', tags: 'text' });
productSchema.index({ category: 1, isActive: 1 });
productSchema.index({ price: 1 });

module.exports = mongoose.model('Product', productSchema);
