import { useState } from "react";
import CharacterModal from "./CharacterModal";

export default function CharacterCard({ character, index }) {
  const [isOpen, setIsOpen] = useState(false);

  // Bootstrap background colors (you can customize more)
  const colors = ["bg-danger", "bg-success", "bg-primary", "bg-warning", "bg-info"];
  const colorClass = colors[index % colors.length];

  return (
    <>
      <div
        onClick={() => setIsOpen(true)}
        className={`card text-white ${colorClass} shadow-lg cursor-pointer`}
        style={{ borderRadius: "1rem", overflow: "hidden", transition: "transform 0.3s" }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        {/* Image */}
        <img
          src={`https://picsum.photos/300/200?random=${index}`}
          alt={character.name}
          className="card-img-top"
          style={{ height: "200px", objectFit: "cover", filter: "brightness(0.9)", transition: "filter 0.3s" }}
          onMouseEnter={(e) => (e.currentTarget.style.filter = "brightness(1)")}
          onMouseLeave={(e) => (e.currentTarget.style.filter = "brightness(0.9)")}
        />

        {/* Overlay with name */}
        <div
          className="card-img-overlay d-flex align-items-end justify-content-center p-2"
          style={{ background: "rgba(0,0,0,0.5)" }}
        >
          <h2 className="text-white fw-bold text-center text-truncate w-100 mb-0">
            {character.name}
          </h2>
        </div>
      </div>

      {isOpen && <CharacterModal character={character} onClose={() => setIsOpen(false)} />}
    </>
  );
}
