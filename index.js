// backend/index.js

const express = require("express");
const cors = require("cors");
const Database = require("better-sqlite3");

const app = express();

app.use(cors());
app.use(express.json());

const db = new Database("data.db");

// Create movies table
db.prepare(`
CREATE TABLE IF NOT EXISTS movies (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    genre TEXT NOT NULL,
    added_at TEXT NOT NULL
)
`).run();

// Create watched table
db.prepare(`
CREATE TABLE IF NOT EXISTS watched (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    movie_id INTEGER NOT NULL,
    watched_on TEXT NOT NULL,
    watched_at TEXT NOT NULL,
    UNIQUE(movie_id, watched_on)
)
`).run();

// Returns total number of times a movie has been watched.
function calculateWatchCount(movieId) {
    const row = db
        .prepare("SELECT COUNT(*) AS count FROM watched WHERE movie_id=?")
        .get(movieId);

    return row.count;
}

function today() {
    return new Date().toISOString().split("T")[0];
}

// Create Movie
app.post("/movies", (req, res) => {
    const { title, genre } = req.body;

    if (!title || !title.trim()) {
        return res.status(400).json({
            error: "title is required",
        });
    }

    if (!genre || !genre.trim()) {
        return res.status(400).json({
            error: "genre is required",
        });
    }

    const added_at = new Date().toISOString();

    const result = db
        .prepare(
            `INSERT INTO movies(title,genre,added_at)
             VALUES(?,?,?)`
        )
        .run(title.trim(), genre.trim(), added_at);

    const movie = db
        .prepare("SELECT * FROM movies WHERE id=?")
        .get(result.lastInsertRowid);

    res.status(201).json({
        ...movie,
        watchCount: 0,
    });
});

// Get Movies
app.get("/movies", (req, res) => {
    const movies = db
        .prepare(
            "SELECT * FROM movies ORDER BY added_at ASC"
        )
        .all();

    const result = movies.map((movie) => ({
        ...movie,
        watchCount: calculateWatchCount(movie.id),
    }));

    res.json(result);
});

// Watch Movie
app.post("/movies/:id/watch", (req, res) => {
    const id = Number(req.params.id);

    const movie = db
        .prepare("SELECT * FROM movies WHERE id=?")
        .get(id);

    if (!movie) {
        return res.status(404).json({
            error: "Movie not found",
        });
    }

    const watched_on = req.body.watched_on || today();
    const watched_at = new Date().toISOString();

    try {
        const result = db
            .prepare(
                `INSERT INTO watched(movie_id,watched_on,watched_at)
                 VALUES(?,?,?)`
            )
            .run(id, watched_on, watched_at);

        const record = db
            .prepare("SELECT * FROM watched WHERE id=?")
            .get(result.lastInsertRowid);

        res.status(201).json({
            ...record,
            watchCount: calculateWatchCount(id),
        });
    } catch (err) {
        if (err.message.includes("UNIQUE")) {
            return res.status(409).json({
                error: "Already marked watched for this date",
            });
        }

        res.status(500).json({
            error: "Server Error",
        });
    }
});

// Watch History
app.get("/movies/:id/history", (req, res) => {
    const id = Number(req.params.id);

    const movie = db
        .prepare("SELECT * FROM movies WHERE id=?")
        .get(id);

    if (!movie) {
        return res.status(404).json({
            error: "Movie not found",
        });
    }

    const history = db
        .prepare(
            `SELECT watched_on
             FROM watched
             WHERE movie_id=?
             ORDER BY watched_on DESC`
        )
        .all(id)
        .map((item) => item.watched_on);

    res.json(history);
});

// Delete Watch Record
app.delete("/movies/:id/watch/:date", (req, res) => {
    const id = Number(req.params.id);
    const date = req.params.date;

    db.prepare(
        `DELETE FROM watched
         WHERE movie_id=?
         AND watched_on=?`
    ).run(id, date);

    res.json({
        message: "Watch record removed",
    });
});

// Delete Movie
app.delete("/movies/:id", (req, res) => {
    const id = Number(req.params.id);

    db.prepare("DELETE FROM watched WHERE movie_id=?").run(id);

    db.prepare("DELETE FROM movies WHERE id=?").run(id);

    res.json({
        message: `Movie ${id} and its watch history deleted`,
    });
});

app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});