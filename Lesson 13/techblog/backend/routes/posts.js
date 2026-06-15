// ── Routes: /api/posts ───────────────────────────────────────
// Урок 14: полный CRUD для постов + лайки

const router  = require('express').Router();
const auth    = require('../middleware/auth');
const Post    = require('../models/Post');
const Comment = require('../models/Comment');

function normalizeTags(tags = []) {
  if (typeof tags === 'string') {
    return tags.split(',').map((tag) => tag.trim().toLowerCase()).filter(Boolean);
  }
  return tags.map((tag) => String(tag).trim().toLowerCase()).filter(Boolean);
}

// GET /api/posts — список постов (пагинация + поиск + тег)
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 6, search = '', tag = '' } = req.query;
    const filter = { published: true };

    if (search) {
      filter.$or = [
        { title:   { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
      ];
    }
    if (tag) filter.tags = tag.toLowerCase();

    const skip  = (Number(page) - 1) * Number(limit);
    const total = await Post.countDocuments(filter);
    const posts = await Post.find(filter)
      .populate('author', 'name avatar')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    res.json({ data: posts, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/posts/:id — один пост + увеличиваем просмотры
router.get('/:id', async (req, res) => {
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    ).populate('author', 'name avatar bio');

    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/posts — создать пост
router.post('/', auth, async (req, res) => {
  try {
    const { title, content, tags, excerpt, coverImage } = req.body;
    const post = await Post.create({
      title,
      content,
      tags: normalizeTags(tags),
      excerpt,
      coverImage,
      author: req.user.id,
    });
    await post.populate('author', 'name avatar');
    res.status(201).json(post);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT /api/posts/:id — обновить пост
router.put('/:id', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });

    // только автор может редактировать
    if (post.author.toString() !== req.user.id) {
      return res.status(403).json({ error: 'Not your post' });
    }

    const { title, content, tags, excerpt, coverImage, published } = req.body;
    if (title !== undefined) post.title = title;
    if (content !== undefined) post.content = content;
    if (excerpt !== undefined) post.excerpt = excerpt;
    if (coverImage !== undefined) post.coverImage = coverImage;
    if (published !== undefined) post.published = published;
    if (tags !== undefined) post.tags = normalizeTags(tags);
    await post.save();
    res.json(post);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE /api/posts/:id — удалить пост и его комментарии
router.delete('/:id', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });

    if (post.author.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Not your post' });
    }

    await Comment.deleteMany({ post: post._id });
    await post.deleteOne();
    res.json({ message: 'Post deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/posts/:id/like — поставить/убрать лайк
router.post('/:id/like', auth, async (req, res) => {
  try {
    const post    = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });

    const userId  = req.user.id;
    const alreadyLiked = post.likes.includes(userId);

    if (alreadyLiked) {
      // убираем лайк
      post.likes = post.likes.filter((id) => id.toString() !== userId);
    } else {
      post.likes.push(userId);
    }

    await post.save();
    res.json({ likes: post.likes.length, liked: !alreadyLiked });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/posts/:id/comments — комментарии к посту
router.get('/:id/comments', async (req, res) => {
  try {
    const comments = await Comment.find({ post: req.params.id })
      .populate('author', 'name avatar')
      .sort({ createdAt: 1 });
    res.json(comments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/posts/:id/comments — добавить комментарий
router.post('/:id/comments', auth, async (req, res) => {
  try {
    const comment = await Comment.create({
      text:   req.body.text,
      author: req.user.id,
      post:   req.params.id,
    });
    await comment.populate('author', 'name avatar');
    res.status(201).json(comment);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
