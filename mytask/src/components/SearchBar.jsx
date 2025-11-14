import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    onSearch(value);  // Parent ko query bhejenge
  };

  return (
    <input
      type="text"
      placeholder="Search characters..."
      value={query}
      onChange={handleChange}
      className="w-full max-w-md px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  );
}
