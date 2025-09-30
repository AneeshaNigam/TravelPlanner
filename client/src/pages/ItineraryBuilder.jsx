import React, { useState } from "react";
import { getAttractions } from "../services/attractionService";
import "bootstrap/dist/css/bootstrap.min.css";

export default function ItineraryBuilder() {
  const [destination, setDestination] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [attractions, setAttractions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // helper to keep unique by key
  const uniqueBy = (arr, keyFn) =>
    arr.filter((v, i, a) => a.findIndex((t) => keyFn(t) === keyFn(v)) === i);

  const handleSearch = async () => {
    if (!destination.trim()) return;

    setLoading(true);
    setError("");
    try {
      const results = await getAttractions(destination);

      const uniqueResults = uniqueBy(
        results.map((r) => ({
          ...r,
          display_name: r.display_name || r.name || "Unknown Destination",
        })),
        (x) => x.display_name
      );

      setSearchResults(uniqueResults);
      setSelectedDestination(null);
      setAttractions([]);
    } catch (err) {
      setError("Failed to fetch destinations. Try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectDestination = async (dest) => {
    setSelectedDestination(dest);
    setSearchResults([]);
    setLoading(true);
    setError("");

    try {
      const data = await getAttractions(dest.display_name);

      const uniqueAttractions = uniqueBy(
        data.map((attr) => ({
          ...attr,
          name: attr.name || attr.display_name || "Unknown Attraction",
        })),
        (x) => x.name
      );

      setAttractions(uniqueAttractions);
    } catch (err) {
      setError("Failed to fetch attractions.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      <h2 className="mb-3">Itinerary Builder</h2>

      {/* Search Bar */}
      <div className="input-group mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Enter destination"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
        />
        <button className="btn btn-primary" onClick={handleSearch}>
          Search
        </button>
      </div>

      {loading && <p className="text-muted">Loading...</p>}
      {error && <p className="text-danger">{error}</p>}

      {/* Search Results */}
      {searchResults.length > 0 && (
        <ul className="list-group mb-3">
          {searchResults.map((dest, idx) => (
            <li
              key={idx}
              className="list-group-item list-group-item-action"
              style={{ cursor: "pointer" }}
              onClick={() => handleSelectDestination(dest)}
            >
              {dest.display_name}
            </li>
          ))}
        </ul>
      )}

      {/* Destination Details */}
      {selectedDestination && (
        <div className="mb-3 card p-3 shadow">
          <h4>Destination Details</h4>
          <p>
            <strong>Name:</strong>{" "}
            {selectedDestination.name || selectedDestination.display_name}
          </p>
          <p>
            <strong>Address:</strong> {selectedDestination.display_name}
          </p>
          <p>
            <strong>Latitude:</strong> {selectedDestination.lat}
          </p>
          <p>
            <strong>Longitude:</strong> {selectedDestination.lon}
          </p>
        </div>
      )}

      {/* Attractions */}
      {attractions.length > 0 && (
        <div>
          <h5>Top Attractions</h5>
          <div className="row">
            {attractions.map((attr, idx) => (
              <div key={idx} className="col-md-6 mb-3">
                <div className="card h-100 shadow-sm">
                  <div className="card-body">
                    <h6 className="card-title">{attr.name}</h6>
                    <p className="card-text">
                      {attr.address || "No address available"}
                    </p>
                    {attr.category && (
                      <div>
                        {attr.category.map((c, i) => (
                          <span
                            key={i}
                            className="badge bg-info text-dark me-1"
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
