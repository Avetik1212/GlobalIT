// ── Routes: /api/comments ────────────────────────────────────

const router  = require('express').Router();
const auth    = require('../middleware/auth');
const Comment = require('../models/Comment');

// DELETE /api/comments/:id — удалить комментарий
router.delete('/:id', auth, async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) return res.status(404).json({ error: 'Comment not found' });

    // только автор комментария или admin может удалить
    if (comment.author.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Access denied' });
    }

    await comment.deleteOne();
    res.json({ message: 'Comment deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/comments/:id — редактировать комментарий
router.put('/:id', auth, async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) return res.status(404).json({ error: 'Comment not found' });

    if (comment.author.toString() !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }

    comment.text = req.body.text;
    await comment.save();
    await comment.populate('author', 'name avatar');
    res.json(comment);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
