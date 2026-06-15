// ============================================================
//  УРОК 14 — ФИНАЛЬНЫЙ ПРОЕКТ: API МАРШРУТЫ
//  TechBlog — backend routes для постов и комментариев
//  GlobalIT | 2026
// ============================================================
//
//  В этом уроке создаём полный API для блога.
//  Это файл routes/posts.js для нашего проекта.
//
//  Маршруты постов:
//  GET    /api/posts          — все посты (с поиском и пагинацией)
//  GET    /api/posts/:id      — один пост (увеличить views)
//  POST   /api/posts          — создать (нужен токен)
//  PUT    /api/posts/:id      — обновить (только автор)
//  DELETE /api/posts/:id      — удалить (только автор)
//  POST   /api/posts/:id/like — лайкнуть/убрать лайк (нужен токен)
//
//  Маршруты комментариев:
//  GET    /api/posts/:id/comments   — комментарии поста
//  POST   /api/posts/:id/comments   — добавить комментарий (нужен токен)
//  DELETE /api/comments/:id         — удалить (только автор)
// ============================================================

const express = require("express");
const router  = express.Router();
const Post    = require("../models/Post");
const Comment = require("../models/Comment");
const auth    = require("../middleware/auth");


// ────────────────────────────────────────────────────────────
// 1. GET /api/posts — ВСЕ ПОСТЫ
//    Поддерживает: поиск, фильтр по тегу, пагинация, сортировка
// ────────────────────────────────────────────────────────────

router.get("/", async (req, res) => {
    try {
        const {
            page   = 1,
            limit  = 10,
            search = "",
            tag    = "",
            sort   = "newest"  // newest | popular | oldest
        } = req.query;

        // Строим фильтр
        const filter = { status: "published" };

        if (search) {
            filter.$or = [
                { title:   { $regex: search, $options: "i" } },
                { content: { $regex: search, $options: "i" } },
            ];
        }
        if (tag) {
            filter.tags = tag.toLowerCase();
        }

        // Сортировка
        const sortOptions = {
            newest:  { createdAt: -1 },
            oldest:  { createdAt:  1 },
            popular: { views: -1 },
        };
        const sortQuery = sortOptions[sort] || sortOptions.newest;

        // Запрос с пагинацией
        const skip  = (parseInt(page) - 1) * parseInt(limit);
        const posts = await Post.find(filter)
            .populate("author", "name avatar")
            .sort(sortQuery)
            .skip(skip)
            .limit(parseInt(limit))
            .select("-content"); // не загружаем контент в списке (оптимизация)

        const total = await Post.countDocuments(filter);

        res.json({
            posts,
            pagination: {
                total,
                page:       parseInt(page),
                limit:      parseInt(limit),
                totalPages: Math.ceil(total / parseInt(limit)),
                hasNext:    skip + posts.length < total,
            }
        });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});


// ────────────────────────────────────────────────────────────
// 2. GET /api/posts/:id — ОДИН ПОСТ
// ────────────────────────────────────────────────────────────

router.get("/:id", async (req, res) => {
    try {
        // Увеличиваем счётчик просмотров и возвращаем обновлённый документ
        const post = await Post.findByIdAndUpdate(
            req.params.id,
            { $inc: { views: 1 } },
            { new: true }
        )
        .populate("author", "name avatar bio");

        if (!post) return res.status(404).json({ error: "Post not found" });

        res.json({ post });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});


// ────────────────────────────────────────────────────────────
// 3. POST /api/posts — СОЗДАТЬ ПОСТ (нужен токен)
// ────────────────────────────────────────────────────────────

router.post("/", auth, async (req, res) => {
    try {
        const { title, content, tags, status, cover } = req.body;

        if (!title || !content) {
            return res.status(400).json({ error: "Title and content are required" });
        }

        // Парсим теги (если пришла строка "js, react" → ["js", "react"])
        const parsedTags = typeof tags === "string"
            ? tags.split(",").map(t => t.trim().toLowerCase()).filter(Boolean)
            : tags || [];

        const post = await Post.create({
            title,
            content,
            tags:   parsedTags,
            status: status || "published",
            cover:  cover  || "",
            author: req.user._id  // берём из токена, не из тела запроса!
        });

        await post.populate("author", "name avatar");
        res.status(201).json({ post });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});


// ────────────────────────────────────────────────────────────
// 4. PUT /api/posts/:id — ОБНОВИТЬ ПОСТ (только автор)
// ────────────────────────────────────────────────────────────

router.put("/:id", auth, async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ error: "Post not found" });

        // Проверяем что это автор
        if (post.author.toString() !== req.user._id.toString()) {
            return res.status(403).json({ error: "Not authorized" });
        }

        const { title, content, tags, status, cover } = req.body;

        // Обновляем поля
        if (title)   post.title   = title;
        if (content) post.content = content;
        if (cover !== undefined) post.cover = cover;
        if (status)  post.status  = status;
        if (tags) {
            post.tags = typeof tags === "string"
                ? tags.split(",").map(t => t.trim().toLowerCase())
                : tags;
        }

        await post.save();
        await post.populate("author", "name avatar");
        res.json({ post });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});


// ────────────────────────────────────────────────────────────
// 5. DELETE /api/posts/:id — УДАЛИТЬ ПОСТ (только автор)
// ────────────────────────────────────────────────────────────

router.delete("/:id", auth, async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ error: "Post not found" });

        if (post.author.toString() !== req.user._id.toString()) {
            return res.status(403).json({ error: "Not authorized" });
        }

        // Удаляем пост и все его комментарии
        await Comment.deleteMany({ post: post._id });
        await post.deleteOne();

        res.json({ message: "Post deleted successfully" });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});


// ────────────────────────────────────────────────────────────
// 6. POST /api/posts/:id/like — ЛАЙК / УБРАТЬ ЛАЙК
// ────────────────────────────────────────────────────────────

router.post("/:id/like", auth, async (req, res) => {
    try {
        const post   = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ error: "Post not found" });

        const userId  = req.user._id;
        const hasLike = post.likes.includes(userId);

        if (hasLike) {
            post.likes.pull(userId);   // убираем лайк
        } else {
            post.likes.push(userId);   // добавляем лайк
        }

        await post.save();
        res.json({ liked: !hasLike, likesCount: post.likes.length });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});


// ────────────────────────────────────────────────────────────
// 7. GET /api/posts/:id/comments — КОММЕНТАРИИ ПОСТА
// ────────────────────────────────────────────────────────────

router.get("/:id/comments", async (req, res) => {
    try {
        const comments = await Comment.find({ post: req.params.id })
            .populate("author", "name avatar")
            .sort({ createdAt: -1 });

        res.json({ comments, count: comments.length });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});


// ────────────────────────────────────────────────────────────
// 8. POST /api/posts/:id/comments — ДОБАВИТЬ КОММЕНТАРИЙ
// ────────────────────────────────────────────────────────────

router.post("/:id/comments", auth, async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ error: "Post not found" });

        const { content } = req.body;
        if (!content || content.trim().length < 2) {
            return res.status(400).json({ error: "Comment too short" });
        }

        const comment = await Comment.create({
            content: content.trim(),
            author:  req.user._id,
            post:    post._id
        });

        await comment.populate("author", "name avatar");
        res.status(201).json({ comment });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});


// ────────────────────────────────────────────────────────────
// 9. МАРШРУТЫ ДЛЯ МОИ ПОСТЫ (в routes/users.js)
// ────────────────────────────────────────────────────────────

/*
// GET /api/users/:id/posts — посты конкретного пользователя
router.get("/:id/posts", async (req, res) => {
    const posts = await Post.find({
        author: req.params.id,
        status: "published"
    })
    .populate("author", "name avatar")
    .sort({ createdAt: -1 });

    res.json({ posts, count: posts.length });
});
*/

module.exports = router;


// ────────────────────────────────────────────────────────────
// 10. ПРАКТИЧЕСКОЕ ЗАДАНИЕ
// ────────────────────────────────────────────────────────────
//
//  Протестируй все маршруты через Postman:
//
//  1. Зарегистрируйся и получи токен
//  2. Создай 3 поста (с разными тегами)
//  3. GET /api/posts → убедись что видишь посты
//  4. GET /api/posts?search=javascript → поиск работает
//  5. GET /api/posts?tag=react → фильтр по тегу работает
//  6. POST /api/posts/:id/like → лайк работает
//  7. POST /api/posts/:id/comments → комментарий создан
//  8. Попробуй удалить чужой пост → должна быть ошибка 403
//
// ────────────────────────────────────────────────────────────
