import { useNavigate } from "react-router-dom";

function MovieCard({ movie }) {
  const navigate = useNavigate();

  const handleImageError = (e) => {
    e.target.src = "https://placehold.co/300x450/1f2937/facc15?text=No+Poster";
  };

  const posterUrl =
    movie.Poster && movie.Poster !== "N/A"
      ? movie.Poster
      : "https://placehold.co/300x450/1f2937/facc15?text=No+Poster";

  return (
    <div
      onClick={() => navigate(`/movie/${movie.imdbID}`)}
      className="bg-gray-800 rounded-xl overflow-hidden cursor-pointer 
                 hover:scale-105 hover:shadow-2xl hover:shadow-yellow-400/20 
                 transition-all duration-300 group"
    >
      
      <div className="relative overflow-hidden">
        <img
          src={posterUrl}
          alt={movie.Title}
          onError={handleImageError}
          className="w-full h-72 object-cover group-hover:opacity-80 transition-opacity"
        />
        
        <span className="absolute top-2 right-2 bg-yellow-400 text-gray-900 
                         text-xs font-bold px-2 py-1 rounded-full uppercase">
          {movie.Type}
        </span>
      </div>

      
      <div className="p-4">
        <h3 className="text-white font-bold text-lg leading-tight mb-1 
                       line-clamp-2 group-hover:text-yellow-400 transition-colors">
          {movie.Title}
        </h3>
        <p className="text-gray-400 text-sm">{movie.Year}</p>
      </div>
    </div>
  );
}

export default MovieCard;