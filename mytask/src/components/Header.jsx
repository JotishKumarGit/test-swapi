import SearchBar from "./SearchBar";

export default function Header({ onSearch }) {
  return (
    <header className="bg-dark text-white shadow sticky-top">
      <div className="container py-3 d-flex flex-column flex-sm-row align-items-center justify-content-between">
        <h1 className="h3 fw-bold mb-3 mb-sm-0">Star Wars Characters</h1>
        <SearchBar onSearch={onSearch} />
      </div>
    </header>
  );
}
