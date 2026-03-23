import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getMovieDetails } from "../services/api";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

function MovieDetailPage() {
  const { imdbID } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await getMovieDetails(imdbID);
        setMovie(data);
      } catch (err) {
        setError(err.message || "Failed to load movie details.");
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [imdbID]);

  const posterUrl =
    movie?.Poster && movie?.Poster !== "N/A"
      ? movie?.Poster
      : "https://placehold.co/300x450/1f2937/facc15?text=No+Poster";

  return (
    <div className="min-h-screen bg-gray-900 text-white">

      
      <div className="max-w-6xl mx-auto px-4 pt-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-yellow-400 hover:text-yellow-300 font-bold mb-6"
        >
          ← Back to Search
        </button>
      </div>

      
      {loading && <Loader />}

      
      {!loading && error && <ErrorMessage message={error} />}

     
      {!loading && !error && movie && (
        <div className="max-w-6xl mx-auto px-4 pb-16">

          <div className="flex flex-col md:flex-row gap-10">

            <div style={{ flexShrink: 0 }}>
              <img
                src={posterUrl}
                alt={movie.Title}
                className="w-72 rounded-2xl shadow-2xl mx-auto"
              />
            </div>

        
            <div className="flex-1">

             
              <h1 className="text-4xl font-extrabold text-yellow-400 mb-1">
                {movie.Title}
              </h1>

             
              <p className="text-gray-400 text-lg mb-4">
                {movie.Year} • {movie.Runtime} • {movie.Rated}
              </p>

          
              <div className="flex flex-wrap gap-2 mb-6">
                {movie.Genre.split(",").map((g) => (
                  <span
                    key={g}
                    className="bg-yellow-400 text-gray-900 text-xs font-bold px-3 py-1 rounded-full"
                  >
                    {g.trim()}
                  </span>
                ))}
              </div>

             
              <div className="mb-6">
                <h2 className="text-xl font-bold mb-2">Plot</h2>
                <p className="text-gray-300 leading-relaxed">{movie.Plot}</p>
              </div>

  
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div>
                  <h3 className="text-yellow-400 font-bold mb-1">Director</h3>
                  <p className="text-gray-300">{movie.Director}</p>
                </div>
                <div>
                  <h3 className="text-yellow-400 font-bold mb-1">Cast</h3>
                  <p className="text-gray-300">{movie.Actors}</p>
                </div>
                <div>
                  <h3 className="text-yellow-400 font-bold mb-1">Language</h3>
                  <p className="text-gray-300">{movie.Language}</p>
                </div>
                <div>
                  <h3 className="text-yellow-400 font-bold mb-1">Country</h3>
                  <p className="text-gray-300">{movie.Country}</p>
                </div>
              </div>

      
              <div>
                <h2 className="text-xl font-bold mb-3">Ratings</h2>
                <div className="flex flex-wrap gap-4">
                  {movie.Ratings && movie.Ratings.length > 0 ? (
                    movie.Ratings.map((rating) => (
                      <div
                        key={rating.Source}
                        className="bg-gray-800 rounded-xl px-4 py-3 text-center"
                        style={{ minWidth: "7rem" }}
                      >
                        <p className="text-yellow-400 font-extrabold text-xl">
                          {rating.Value}
                        </p>
                        <p className="text-gray-400 text-xs mt-1">
                          {rating.Source}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-400">No ratings available</p>
                  )}
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MovieDetailPage;