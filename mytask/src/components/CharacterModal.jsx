import { useEffect, useState } from "react";
import { formatDate } from "../uttils/FormatDate";

export default function CharacterModal({ character, onClose }) {
  const [homeworld, setHomeworld] = useState(null);

  useEffect(() => {
    const fetchHomeworld = async () => {
      try {
        const res = await fetch(character.homeworld);
        const data = await res.json();
        setHomeworld(data);
      } catch (err) {
        console.log("Error fetching homeworld");
      }
    };
    fetchHomeworld();
  }, [character.homeworld]);

  return (
    <div
      className="modal fade show d-block"
      tabIndex="-1"
      role="dialog"
      style={{ backgroundColor: "rgba(0,0,0,0.7)" }}
      onClick={onClose}
    >
      <div
        className="modal-dialog modal-dialog-centered modal-lg modal-dialog-scrollable"
        role="document"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content bg-dark text-white rounded-4 shadow-lg border-0">
          {/* Modal Header */}
          <div className="modal-header border-0">
            <h5 className="modal-title fs-3 fw-bold text-center w-100">
              {character.name}
            </h5>
            <button
              type="button"
              className="btn-close btn-close-white"
              aria-label="Close"
              onClick={onClose}
            ></button>
          </div>

          {/* Modal Body */}
          <div className="modal-body">
            {/* Basic Details */}
            <div className="row text-light mb-3">
              <div className="col-6 mb-2">
                <strong>Height:</strong> {(character.height / 100).toFixed(2)} m
              </div>
              <div className="col-6 mb-2">
                <strong>Mass:</strong> {character.mass} kg
              </div>
              <div className="col-6 mb-2">
                <strong>Birth Year:</strong> {character.birth_year}
              </div>
              <div className="col-6 mb-2">
                <strong>Date Added:</strong> {formatDate(new Date())}
              </div>
              <div className="col-12 mb-2">
                <strong>Number of Films:</strong> {character.films.length}
              </div>
            </div>

            {/* Homeworld Info */}
            {homeworld && (
              <div className="border-top border-secondary pt-3">
                <h6 className="text-center fw-bold mb-3">Homeworld Details</h6>
                <div className="row text-center text-light">
                  <div className="col-6 mb-2">
                    <strong>Name:</strong> {homeworld.name}
                  </div>
                  <div className="col-6 mb-2">
                    <strong>Terrain:</strong> {homeworld.terrain}
                  </div>
                  <div className="col-6 mb-2">
                    <strong>Climate:</strong> {homeworld.climate}
                  </div>
                  <div className="col-6 mb-2">
                    <strong>Population:</strong> {homeworld.population}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Modal Footer */}
          <div className="modal-footer border-0 justify-content-center">
            <button
              type="button"
              className="btn btn-outline-light"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
