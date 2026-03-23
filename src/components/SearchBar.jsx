function SearchBar({ query, setQuery, type, setType, onSearch }) {

  
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      onSearch();
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-3 w-full max-w-3xl mx-auto">

    
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Search for movies, series..."
        className="flex-1 px-5 py-3 rounded-lg bg-gray-800 text-white 
                   border border-gray-600 focus:outline-none 
                   focus:border-yellow-400 placeholder-gray-400 text-lg"
      />

      
      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="px-4 py-3 rounded-lg bg-gray-800 text-white 
                   border border-gray-600 focus:outline-none 
                   focus:border-yellow-400 cursor-pointer"
      >
        <option value="">All Types</option>
        <option value="movie">Movies</option>
        <option value="series">Series</option>
        <option value="episode">Episodes</option>
      </select>

     
      <button
        onClick={onSearch}
        className="px-8 py-3 bg-yellow-400 hover:bg-yellow-500 
                   text-gray-900 font-bold rounded-lg transition-colors duration-200"
      >
        Search
      </button>

    </div>
  );
}

export default SearchBar;