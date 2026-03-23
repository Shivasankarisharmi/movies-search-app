import { useState, useEffect } from "react";
import { searchMovies } from "../services/api";
import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";
import Pagination from "../components/Pagination";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

function SearchPage() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const [movies, setMovies] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);
  const [activeQuery, setActiveQuery] = useState("marvel"); 

  
  const fetchMovies = async (searchTerm, page = 1, typeFilter = "") => {
    setLoading(true);
    setError("");
    try {
      const data = await searchMovies(searchTerm, page, typeFilter);
      setMovies(data.Search);
      setTotalResults(parseInt(data.totalResults));
      setCurrentPage(page);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setMovies([]);
      setTotalResults(0);
    } finally {
      setLoading(false);
    }
  };

  
  useEffect(() => {
    fetchMovies("marvel", 1, "");
  }, []);


  const handleSearch = () => {
    if (!query.trim()) {
      setError("Please enter a movie title to search!");
      return;
    }
    setSearched(true);
    setActiveQuery(query);
    fetchMovies(query, 1, type);
  };

  
  const handlePageChange = (newPage) => {
    fetchMovies(activeQuery, newPage, type);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gray-900">

     
      <header className="bg-gray-950 py-8 px-4 shadow-lg">
        <div className="max-w-6xl mx-auto text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-yellow-400 mb-2">
            🎬 MovieSearch
          </h1>
          <p className="text-gray-400 text-lg">
            Search millions of movies, series and episodes
          </p>
        </div>

        <SearchBar
          query={query}
          setQuery={setQuery}
          type={type}
          setType={setType}
          onSearch={handleSearch}
        />
      </header>

      
      <main className="max-w-6xl mx-auto px-4 py-10">

        
        {loading && <Loader />}


        {!loading && error && <ErrorMessage message={error} />}

        {!loading && !error && searched && movies.length === 0 && (
          <ErrorMessage message="No results found. Try a different search!" />
        )}


        {!loading && !error && movies.length > 0 && (
          <>
       
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">
                {searched ? (
                  <>
                    Results for{" "}
                    <span className="text-yellow-400">"{activeQuery}"</span>
                  </>
                ) : (
                  <span className="text-yellow-400">🔥 Popular Movies</span>
                )}
              </h2>
              <p className="text-gray-400 text-sm">
                <span className="text-yellow-400 font-bold">{totalResults}</span>{" "}
                results found
              </p>
            </div>

 
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
              {movies.map((movie) => (
                <MovieCard key={movie.imdbID} movie={movie} />
              ))}
            </div>


            <Pagination
              currentPage={currentPage}
              totalResults={totalResults}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </main>
    </div>
  );
}

export default SearchPage;