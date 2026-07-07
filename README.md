# 🎬 Movie Watchlist Manager

A Full-Stack Movie Watchlist Manager built using **React**, **Node.js**, **Express**, **SQLite (better-sqlite3)**, and **REST APIs**.

The application allows users to maintain a personal movie watchlist, mark movies as watched, view watch history, filter by genre, and manage their collection through a clean and responsive interface.

---

# 📌 Features

- Add new movies
- View all movies
- Delete movies
- Mark movies as watched
- Prevent duplicate watch entries on the same day
- Display watch count for each movie
- Show watch history for the previous 7 days
- Filter movies by genre
- Pagination support
- SQLite database storage
- RESTful API
- Responsive user interface

---

# 🛠 Tech Stack

## Frontend
- React
- Vite
- CSS

## Backend
- Node.js
- Express.js
- better-sqlite3
- CORS

## Database
- SQLite (`data.db`)

---

# Project Structure

```
project/
│
├── backend/
│   ├── index.js
│   ├── data.db
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│
└── README.md
```

---

# Installation

## 1. Clone the Repository

```bash
git clone <repository-url>
```

---

## 2. Backend Setup

Navigate to the backend folder.

```bash
cd backend
```

Install dependencies.

```bash
npm install
```

Start the backend server.

```bash
node index.js
```

The backend runs on:

```
http://localhost:5000
```

---

## 3. Frontend Setup

Open another terminal.

```bash
cd frontend
```

Install dependencies.

```bash
npm install
```

Start the React application.

```bash
npm run dev
```

The frontend runs on:

```
http://localhost:5173
```

---

# Database

The application automatically creates a SQLite database named:

```
data.db
```

## Table: movies

| Column | Type |
|---------|------|
| id | INTEGER |
| title | TEXT |
| genre | TEXT |
| added_at | TEXT |

---

## Table: watched

| Column | Type |
|---------|------|
| id | INTEGER |
| movie_id | INTEGER |
| watched_on | TEXT |
| watched_at | TEXT |

**Constraint**

- UNIQUE(movie_id, watched_on)

This prevents the same movie from being marked as watched more than once on the same day.

---

# API Endpoints

## Add Movie

**POST**

```
/movies
```

Example Request

```json
{
  "title": "Interstellar",
  "genre": "Sci-Fi"
}
```

---

## Get All Movies

**GET**

```
/movies
```

Returns all movies along with their watch count.

---

## Mark Movie as Watched

**POST**

```
/movies/:id/watch
```

Example Request

```json
{
  "watched_on": "2026-07-06"
}
```

If `watched_on` is omitted, today's date is used automatically.

---

## Get Watch History

**GET**

```
/movies/:id/history
```

Example Response

```json
[
  "2026-07-06",
  "2026-07-05",
  "2026-07-02"
]
```

---

## Delete Watch Record

**DELETE**

```
/movies/:id/watch/:date
```

Example

```
/movies/1/watch/2026-07-06
```

Response

```json
{
  "message": "Watch record removed"
}
```

---

## Delete Movie

**DELETE**

```
/movies/:id
```

Example

```
/movies/1
```

Response

```json
{
  "message": "Movie 1 deleted"
}
```

---

# Supported Genres

The application includes the following genres:

- Action
- Comedy
- Drama
- Horror
- Sci-Fi

---

# User Interface

The frontend provides:

- Add Movie Form
- Movie List
- Genre Filter
- Watch Count Display
- Seven-Day Watch History
- Mark Watched Button
- Delete Movie Button
- Pagination Controls

---

# Screenshots

You can add screenshots of your application here.

```
screenshots/
    home.png
    movie-list.png
    watch-history.png
```

---

# Future Enhancements

- Edit Movie Details
- Search Movies
- Favorite Movies
- Movie Ratings
- Notes and Reviews
- Dark Mode
- Export Watchlist
- Sorting by Genre or Watch Count

---

# Author

Developed as a Full-Stack REST API project using **React**, **Express.js**, and **SQLite**.

---

# License

This project is intended for educational and learning purposes.
