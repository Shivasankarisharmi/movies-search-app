import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SearchPage from "./pages/SearchPage";
import MovieDetailPage from "./pages/MovieDetailPage";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-900 text-white">
        <Routes>
          <Route path="/" element={<SearchPage />} />

          <Route path="/movie/:imdbID" element={<MovieDetailPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;