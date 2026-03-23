# 🎬 MovieSearch App

A full-featured movie search application built with React.js that integrates
with the OMDB API. Users can search for movies, view detailed information,
and filter results by type.

## 🌐 Live Demo
[Click here to view the app](#)

---

## ✨ Features

- 🔍 Search movies, series, and episodes by title
- 🎛️ Filter results by type (movie / series / episode) using OMDB API
- 📄 Pagination for large result sets (10 results per page)
- 🎥 Detailed movie page with poster, plot, cast, ratings and genre
- ⚠️ Error handling with user-friendly messages
- 🖼️ Placeholder image for missing posters
- 📱 Fully responsive design for all screen sizes

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React.js | Frontend framework |
| React Router DOM | Page navigation |
| Tailwind CSS | Styling |
| OMDB API | Movie data |
| Vite | Build tool |

---

## 📁 Project Structure
```
src/
├── components/
│   ├── SearchBar.jsx       # Search input, type filter dropdown, search button
│   ├── MovieCard.jsx       # Individual movie card with poster and title
│   ├── Pagination.jsx      # Next/Prev pagination controls
│   ├── Loader.jsx          # Loading spinner
│   └── ErrorMessage.jsx    # User-friendly error display
├── pages/
│   ├── SearchPage.jsx      # Home page with search + movie grid
│   └── MovieDetailPage.jsx # Full movie details page
├── services/
│   └── api.js              # All OMDB API calls
└── App.jsx                 # React Router setup
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js installed
- OMDB API key (free at https://www.omdbapi.com/apikey.aspx)

### Installation

### 1. Clone the repository
git clone https://github.com/your-username/movies-search-app.git

### 2. Go into the project folder
cd movies-search-app

### 3. Install dependencies
npm install

### 4. Add your OMDB API key
Open src/services/api.js and replace:
const API_KEY = "your_api_key_here";

### 5. Start the development server
npm run dev

### 6. Open in browser
http://localhost:5173

---

## 🔑 API Reference

This app uses the [OMDB API](https://www.omdbapi.com/).

| Endpoint | Description |
|----------|-------------|
| `?s={query}&type={type}&page={page}&apikey={key}` | Search movies |
| `?i={imdbID}&plot=full&apikey={key}` | Get movie details |

---

## 📸 Pages

### 🏠 Home / Search Page
- Displays popular movies by default
- Search bar with keyword input
- Dropdown filter by type (uses API filter, not array.filter())
- Responsive movie grid with posters
- Pagination controls

### 🎬 Movie Detail Page
- Full movie poster
- Title, year, runtime, rating
- Genre tags
- Full plot summary
- Director, cast, language, country
- Ratings from IMDB, Rotten Tomatoes, Metacritic

