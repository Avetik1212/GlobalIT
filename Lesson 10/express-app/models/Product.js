// ── Mongoose Model: Product ──────────────────────────────────
// Урок 10-11: пример модели для CRUD операций

const mongoose = require('mongoose');

// Schema — описывает структуру документа в коллекции
const productSchema = new mongoose.Schema(
  {
    name: {
      type:     String,
      required: [true, 'Product name is required'],
      trim:     true,
    },
    price: {
      type:    Number,
      required: [true, 'Price is required'],
      min:     [0, 'Price cannot be negative'],
    },
    category: {
      type:    String,
      enum:    ['electronics', 'clothing', 'food', 'books', 'other'],
      default: 'other',
    },
    inStock: {
      type:    Boolean,
      default: true,
    },
    description: {
      type: String,
      default: '',
    },
    tags: [String], // массив строк
  },
  {
    timestamps: true, // автоматически добавляет createdAt и updatedAt
  }
);

// Виртуальное поле — не хранится в БД, вычисляется при запросе
productSchema.virtual('priceWithTax').get(function () {
  return (this.price * 1.12).toFixed(2);
});

// Model — объект для работы с коллекцией "products"
module.exports = mongoose.model('Product', productSchema);
