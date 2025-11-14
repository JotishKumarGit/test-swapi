import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (query) => {
    setSearchQuery(query);
    // Ab aage Home page me is query ke basis pe filter kar sakte ho
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-800">
      <Header onSearch={handleSearch} />
      <main className="flex-grow">
        <Home searchQuery={searchQuery} />
      </main>
      <Footer />
    </div>
  );
}
