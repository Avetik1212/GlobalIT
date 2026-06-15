// ============================================================
//  УРОК 11 — MONGODB + MONGOOSE: БАЗА ДАННЫХ
//  GlobalIT | 2026
// ============================================================
//
//  MongoDB — база данных которая хранит данные как JSON (BSON).
//  Mongoose — библиотека для удобной работы с MongoDB из Node.js.
//
//  Установка:
//  1. Скачай MongoDB Community Server: mongodb.com/try/download
//  2. npm install mongoose
//  3. Запусти MongoDB: mongod (в отдельном терминале)
//
//  Или используй MongoDB Atlas (бесплатное облако):
//  atlas.mongodb.com
// ============================================================

const mongoose = require("mongoose");


// ────────────────────────────────────────────────────────────
// 1. ПОДКЛЮЧЕНИЕ К БАЗЕ ДАННЫХ
// ────────────────────────────────────────────────────────────

const DB_URL = process.env.MONGODB_URI || "mongodb://localhost:27017/myapp";

mongoose.connect(DB_URL)
    .then(() => console.log("MongoDB connected!"))
    .catch(err => console.log("Connection error:", err.message));

// Отслеживание состояния подключения
mongoose.connection.on("connected",    () => console.log("DB: connected"));
mongoose.connection.on("disconnected", () => console.log("DB: disconnected"));
mongoose.connection.on("error",        (e) => console.log("DB error:", e));


// ────────────────────────────────────────────────────────────
// 2. СХЕМЫ И МОДЕЛИ
//    Schema — описывает структуру документа (поля и их типы)
//    Model  — класс для работы с коллекцией документов
// ────────────────────────────────────────────────────────────

// Схема пользователя
const userSchema = new mongoose.Schema({
    name: {
        type:     String,
        required: [true, "Name is required"],
        trim:     true, //probelneri jnjum
        minlength: [2, "Name must be at least 2 characters"],
        maxlength: [50, "Name cannot exceed 50 characters"]
    },
    email: {
        type:     String,
        required: [true, "Email is required"],
        unique:   true,
        lowercase: true,
        match:    [/\S+@\S+\.\S+/, "Invalid email format"]
    },
    age: {
        type: Number,
        min:  [0,   "Age cannot be negative"],
        max:  [150, "Age is too high"]
    },
    role: {
        type:    String,
        enum:    ["user", "admin", "moderator"], // только эти значения
        default: "user"
    },
    isActive: {
        type:    Boolean,
        default: true
    },
    createdAt: {
        type:    Date,
        default: Date.now
    }
}, {
    timestamps: true // автоматически добавит createdAt и updatedAt
});

// Создаём модель
const User = mongoose.model("User", userSchema);


// ────────────────────────────────────────────────────────────
// 3. SCHEMA MIDDLEWARE (Хуки)
//    Код который выполняется до/после операций.
//    На этом уроке держим пример простым: чистим email перед сохранением.
//    Хэширование пароля будет отдельной темой в уроке 12.
// ────────────────────────────────────────────────────────────

userSchema.pre("save", function(next) {
    if (this.isModified("email")) {
        this.email = this.email.trim().toLowerCase();
    }
    next();
});


// ────────────────────────────────────────────────────────────
// 4. CRUD — CREATE (СОЗДАНИЕ)
// ────────────────────────────────────────────────────────────

async function createUser() {
    try {
        // Способ 1: new + save()
        const user1 = new User({ name: "Alex",  email: "alex@mail.com",  age: 25 });
        await user1.save();
        console.log("Created:", user1._id);

        // Способ 2: create() — короче
        const user2 = await User.create({ name: "Sarah", email: "sarah@mail.com", age: 22 });
        console.log("Created:", user2._id);

        // Создание нескольких сразу
        const users = await User.insertMany([
            { name: "Tom",  email: "tom@mail.com",  age: 30 },
            { name: "Kate", email: "kate@mail.com", age: 28 },
        ]);
        console.log("Bulk created:", users.length, "users");

    } catch (error) {
        console.log("Create error:", error.message);
    }
}


// ────────────────────────────────────────────────────────────
// 5. CRUD — READ (ЧТЕНИЕ)
// ────────────────────────────────────────────────────────────

async function readUsers() {
    // Найти всех
    const all = await User.find();
    console.log("Total users:", all.length);

    // Найти с фильтром
    const adults = await User.find({ age: { $gte: 18 } }); // >= 18
    console.log("Adults:", adults.length);

    // Найти одного по ID
    const byId = await User.findById("64f1a2b3c4d5e6f7a8b9c0d1");
    console.log("By ID:", byId?.name);

    // Найти одного по условию
    const byEmail = await User.findOne({ email: "alex@mail.com" });
    console.log("By email:", byEmail?.name);

    // Выбрать только нужные поля (select)
    const names = await User.find().select("name email -_id"); // -_id скрывает _id
    console.log("Names only:", names);

    // Сортировка
    const sorted = await User.find().sort({ age: -1 }); // -1 = по убыванию

    // Пагинация
    const page = 1;
    const limit = 10;
    const paginated = await User.find()
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit);
    console.log("Page 1:", paginated.length, "users");

    // Подсчёт
    const count = await User.countDocuments({ isActive: true });
    console.log("Active users:", count);
}


// ────────────────────────────────────────────────────────────
// 6. CRUD — UPDATE (ОБНОВЛЕНИЕ)
// ────────────────────────────────────────────────────────────

async function updateUsers() {
    const id = "64f1a2b3c4d5e6f7a8b9c0d1"; // пример ID

    // Найти и обновить (возвращает обновлённый документ)
    const updated = await User.findByIdAndUpdate(
        id,
        { name: "Alexander", age: 26 },
        { new: true } // без этого вернёт старый документ!
    );
    console.log("Updated:", updated?.name);

    // Найти по условию и обновить
    await User.findOneAndUpdate(
        { email: "alex@mail.com" },
        { isActive: false }
    );

    // Обновить несколько документов
    const result = await User.updateMany(
        { age: { $lt: 18 } },   // условие
        { role: "user" }         // что обновить
    );
    console.log("Updated count:", result.modifiedCount);

    // Атомарные операции MongoDB
    await User.findByIdAndUpdate(id, {
        $set:   { name: "Alex" },       // установить поле
        $inc:   { age: 1 },             // увеличить на 1
        $push:  { tags: "premium" },    // добавить в массив
        $pull:  { tags: "basic" },      // убрать из массива
        $unset: { tempField: "" },      // удалить поле
    });
}


// ────────────────────────────────────────────────────────────
// 7. CRUD — DELETE (УДАЛЕНИЕ)
// ────────────────────────────────────────────────────────────

async function deleteUsers() {
    const id = "64f1a2b3c4d5e6f7a8b9c0d1";

    // Удалить по ID
    await User.findByIdAndDelete(id);
    console.log("User deleted");

    // Удалить несколько
    const result = await User.deleteMany({ isActive: false });
    console.log("Deleted:", result.deletedCount, "users");
}


// ────────────────────────────────────────────────────────────
// 8. POPULATE — СВЯЗИ МЕЖДУ КОЛЛЕКЦИЯМИ
// ────────────────────────────────────────────────────────────

// Схема поста (ссылается на User)
const postSchema = new mongoose.Schema({
    title:   { type: String, required: true },
    content: { type: String, required: true },
    author:  { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    tags:    [String],
    likes:   [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    views:   { type: Number, default: 0 },
}, { timestamps: true });

const Post = mongoose.model("Post", postSchema);

// Создать пост
async function createPost(userId) {
    const post = await Post.create({
        title:   "My First Post",
        content: "This is the content of my first post.",
        author:  userId,
        tags:    ["javascript", "nodejs"]
    });
    console.log("Post created:", post._id);
}

// Загрузить посты С данными автора (populate)
async function getPostsWithAuthors() {
    const posts = await Post.find()
        .populate("author", "name email")  // вместо ID — объект User
        .sort({ createdAt: -1 });

    posts.forEach(post => {
        console.log(`"${post.title}" by ${post.author.name}`);
    });
}


// ────────────────────────────────────────────────────────────
// 9. АГРЕГАЦИЯ — СЛОЖНЫЕ ЗАПРОСЫ
// ────────────────────────────────────────────────────────────

async function getStats() {
    const stats = await User.aggregate([
        { $match: { isActive: true } },           // фильтр
        { $group: {
            _id:      "$role",                     // группировка по role
            count:    { $sum: 1 },                 // количество
            avgAge:   { $avg: "$age" },            // средний возраст
        }},
        { $sort: { count: -1 } },                  // сортировка
    ]);

    console.log("Stats by role:", stats);
}


// ────────────────────────────────────────────────────────────
// 10. ПРАКТИЧЕСКОЕ ЗАДАНИЕ
// ────────────────────────────────────────────────────────────
//
//  Создай модели и функции для блог-платформы:
//
//  Модель Post:
//  - title (string, required)
//  - content (string, required)
//  - author (ObjectId → User)
//  - tags ([string])
//  - status: "draft" | "published"
//  - views (number, default 0)
//  - timestamps
//
//  Функции:
//  1. createPost(userId, title, content, tags) → Post
//  2. getAllPosts(status) → посты с автором (populate)
//  3. getPostById(id) → пост + увеличить views на 1
//  4. updatePost(id, userId, changes) → проверить что автор тот же!
//  5. deletePost(id, userId) → только автор может удалить
//  6. getPostsByUser(userId) → все посты пользователя
//  7. getStats() → { totalPosts, publishedPosts, topAuthor }
//
// ────────────────────────────────────────────────────────────
