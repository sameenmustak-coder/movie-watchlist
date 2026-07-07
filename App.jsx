// frontend/src/App.jsx

import { useState, useEffect } from "react";
import "./App.css";

const API_URL = "http://localhost:5000";

function App() {
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");

  const [movies, setMovies] = useState([]);
  const [history, setHistory] = useState({});

  const [loading, setLoading] = useState(true);

  const today = new Date().toISOString().split("T")[0];

  async function refreshAll() {
    try {
      const res = await fetch(`${API_URL}/movies`);
      const data = await res.json();

      setMovies(data);

      const map = {};

      for (const movie of data) {
        const r = await fetch(`${API_URL}/movies/${movie.id}/history`);
        map[movie.id] = await r.json();
      }

      setHistory(map);
      setLoading(false);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    refreshAll();
  }, []);

  async function addMovie() {
    if (!title.trim() || !genre.trim()) return;

    try {
      await fetch(`${API_URL}/movies`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: title.trim(),
          genre: genre.trim(),
        }),
      });

      setTitle("");
      setGenre("");

      refreshAll();
    } catch (err) {
      console.error(err);
    }
  }

  async function markWatched(id) {
    try {
      await fetch(`${API_URL}/movies/${id}/watch`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({}),
      });

      refreshAll();
    } catch (err) {
      console.error(err);
    }
  }

  async function deleteMovie(id) {
    try {
      await fetch(`${API_URL}/movies/${id}`, {
        method: "DELETE",
      });

      refreshAll();
    } catch (err) {
      console.error(err);
    }
  }

  function lastSevenDays() {
    const days = [];

    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);

      days.push({
        full: d.toISOString().split("T")[0],
        day: d.getDate(),
      });
    }

    return days;
  }

  return (
    <div className="container">
      <h1>🎬 Movie Watchlist</h1>

      <div className="add-card">
        <input
          placeholder="Movie Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") addMovie();
          }}
        />

        <input
          placeholder="Genre"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") addMovie();
          }}
        />

        <button onClick={addMovie}>Add Movie</button>
      </div>

      {loading ? (
        <p>Loading movies...</p>
      ) : movies.length === 0 ? (
        <p>No movies added yet.</p>
      ) : (
        movies.map((movie) => {
          const watchedToday =
            history[movie.id]?.includes(today) || false;

          return (
            <div className="movie-card" key={movie.id}>
              <h2>{movie.title}</h2>

              <p>
                <strong>Genre:</strong> {movie.genre}
              </p>

              <p className="count">
                {movie.watchCount > 0
                  ? `Watched ${movie.watchCount} times`
                  : "Not watched yet"}
              </p>

              <button
                disabled={watchedToday}
                onClick={() => markWatched(movie.id)}
              >
                {watchedToday
                  ? "✅ Watched Today"
                  : "Mark Watched"}
              </button>

              <div className="history">
                {lastSevenDays().map((d) => (
                  <div
                    key={d.full}
                    className={
                      history[movie.id]?.includes(d.full)
                        ? "box done"
                        : "box"
                    }
                  >
                    {d.day}
                  </div>
                ))}
              </div>

              <button
                className="delete"
                onClick={() => deleteMovie(movie.id)}
              >
                Delete Movie
              </button>
            </div>
          );
        })
      )}
    </div>
  );
}

export default App;