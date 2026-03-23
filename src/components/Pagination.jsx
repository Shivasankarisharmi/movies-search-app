function Pagination({ currentPage, totalResults, onPageChange }) {

  const resultsPerPage = 10; // OMDB returns 10 results per page
  const totalPages = Math.ceil(totalResults / resultsPerPage);


  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-center items-center gap-4 py-10">

      
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-6 py-2 bg-gray-800 text-white rounded-lg 
                   hover:bg-yellow-400 hover:text-gray-900 font-bold
                   disabled:opacity-40 disabled:cursor-not-allowed 
                   transition-colors duration-200"
      >
        ← Prev
      </button>

      
      <span className="text-gray-400">
        Page <span className="text-yellow-400 font-bold">{currentPage}</span> of{" "}
        <span className="text-white font-bold">{totalPages}</span>
      </span>

      
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-6 py-2 bg-gray-800 text-white rounded-lg 
                   hover:bg-yellow-400 hover:text-gray-900 font-bold
                   disabled:opacity-40 disabled:cursor-not-allowed 
                   transition-colors duration-200"
      >
        Next →
      </button>

    </div>
  );
}

export default Pagination;