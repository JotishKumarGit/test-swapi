import { useEffect, useState } from "react";
import CharacterCard from "../components/CharacterCard";

export default function Home({ searchQuery = "" }) {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [nextPage, setNextPage] = useState(null);
  const [prevPage, setPrevPage] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const fetchCharacters = async (url = "https://swapi.dev/api/people/") => {
    try {
      setLoading(true);
      setError(false);
      const res = await fetch(url);
      const data = await res.json();
      setCharacters(data.results);
      setNextPage(data.next);
      setPrevPage(data.previous);

      // Extract page number from URL or default to 1
      const pageMatch = url.match(/page=(\d+)/);
      setCurrentPage(pageMatch ? parseInt(pageMatch[1]) : 1);
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCharacters();
  }, []);

  const filteredCharacters = characters.filter((char) =>
    char.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading)
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <h1 className="text-secondary fw-bold">Loading...</h1>
      </div>
    );

  if (error)
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <h1 className="text-danger fw-bold">Error fetching data</h1>
      </div>
    );

  // Helper to create page numbers
  const pages = [];
  if (prevPage) pages.push(currentPage - 1);
  pages.push(currentPage);
  if (nextPage) pages.push(currentPage + 1);

  return (
    <div className="min-vh-100 bg-dark text-white d-flex flex-column align-items-center p-4">
      <h1 className="display-4 text-center mb-5">Star Wars Characters</h1>

      {/* Characters Grid */}
      <div className="row g-4 w-100 justify-content-center">
        {filteredCharacters.length > 0 ? (
          filteredCharacters.map((char, index) => (
            <div key={index} className="col-12 col-sm-6 col-md-4">
              <CharacterCard character={char} index={index} />
            </div>
          ))
        ) : (
          <p className="text-center text-secondary fs-5 mt-4 col-12">
            No characters found for "{searchQuery}"
          </p>
        )}
      </div>

      {/* Pagination */}
      <nav aria-label="Page navigation" className="mt-4">
        <ul className="pagination justify-content-center">
          <li className={`page-item ${!prevPage ? "disabled" : ""}`}>
            <button
              className="page-link"
              onClick={() => prevPage && fetchCharacters(prevPage)}
            >
              Previous
            </button>
          </li>

          {pages.map((page) => (
            <li
              key={page}
              className={`page-item ${page === currentPage ? "active" : ""}`}
            >
              <button
                className="page-link"
                onClick={() =>
                  fetchCharacters(`https://swapi.dev/api/people/?page=${page}`)
                }
              >
                {page}
              </button>
            </li>
          ))}

          <li className={`page-item ${!nextPage ? "disabled" : ""}`}>
            <button
              className="page-link"
              onClick={() => nextPage && fetchCharacters(nextPage)}
            >
              Next
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
}
