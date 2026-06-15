// ── Mongoose Model: User ─────────────────────────────────────
// Урок 11-12: пользователь с хешированным паролем

const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: {
      type:     String,
      required: [true, 'Name is required'],
      trim:     true,
    },
    email: {
      type:      String,
      required:  [true, 'Email is required'],
      unique:    true,
      lowercase: true,
      match:     [/\S+@\S+\.\S+/, 'Invalid email format'],
    },
    password: {
      type:     String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
    },
    role: {
      type:    String,
      enum:    ['user', 'admin'],
      default: 'user',
    },
    avatar: {
      type:    String,
      default: '',
    },
  },
  { timestamps: true }
);

// Хук pre-save: хешируем пароль перед сохранением
userSchema.pre('save', async function (next) {
  // только если пароль был изменён
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Метод экземпляра: сравниваем введённый пароль с хешем
userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Метод toJSON: убираем пароль при сериализации
userSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

module.exports = mongoose.model('User', userSchema);
