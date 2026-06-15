// ── Model: Post ──────────────────────────────────────────────

const mongoose = require('mongoose');

const postSchema = new mongoose.Schema(
  {
    title: {
      type:     String,
      required: [true, 'Title is required'],
      trim:     true,
    },
    content: {
      type:     String,
      required: [true, 'Content is required'],
    },
    excerpt: {
      type: String, // краткое описание для карточки поста
      default: '',
    },
    tags: {
      type:    [String],
      default: [],
    },
    author: {
      type:     mongoose.Schema.Types.ObjectId,
      ref:      'User',    // связь с коллекцией users
      required: true,
    },
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref:  'User',      // массив id пользователей, поставивших лайк
      },
    ],
    views: {
      type:    Number,
      default: 0,
    },
    coverImage: {
      type:    String,
      default: '',
    },
    published: {
      type:    Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

// виртуальное поле: количество лайков
postSchema.virtual('likesCount').get(function () {
  return this.likes.length;
});

// индексы для быстрого поиска
postSchema.index({ title: 'text', content: 'text' });
postSchema.index({ tags: 1 });
postSchema.index({ author: 1 });

module.exports = mongoose.model('Post', postSchema);
