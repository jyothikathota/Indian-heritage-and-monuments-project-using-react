import { useState } from "react";
import { Link } from "react-router-dom";
import monuments from "../data/monumentsData"; // ✅ FIXED IMPORT
import { useAuth } from "../context/AuthContext.jsx";
import "../styles/Monuments.css";

export default function Monuments() {
  const [search, setSearch] = useState("");
  const [regionFilter, setRegionFilter] = useState("All");
  const [eraFilter, setEraFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");

  const { user, toggleFavorite, isFavorite } = useAuth();

  const regions = ["All", ...new Set(monuments.map((m) => m.region))];
  const eras = ["All", ...new Set(monuments.map((m) => m.era))];
  const types = ["All", ...new Set(monuments.map((m) => m.type))];

  const filtered = monuments.filter((m) => {
    const matchSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.location.toLowerCase().includes(search.toLowerCase());

    const matchRegion = regionFilter === "All" || m.region === regionFilter;
    const matchEra = eraFilter === "All" || m.era === eraFilter;
    const matchType = typeFilter === "All" || m.type === typeFilter;

    return matchSearch && matchRegion && matchEra && matchType;
  });

  return (
    <div className="monuments-page">
      <section className="monuments-hero">
        <h1>Monuments of India</h1>
        <div className="decorative-bar"></div>
        <p className="section-subtitle">
          Explore the architectural masterpieces that tell the story of
          India's glorious past.
        </p>
      </section>

      {/* Filters */}
      <div className="monuments-filters">
        <input
          type="text"
          className="search-input"
          placeholder="Search monuments by name or location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="filter-select"
          value={regionFilter}
          onChange={(e) => setRegionFilter(e.target.value)}
        >
          {regions.map((r) => (
            <option key={r} value={r}>
              {r === "All" ? "All Regions" : r}
            </option>
          ))}
        </select>

        <select
          className="filter-select"
          value={eraFilter}
          onChange={(e) => setEraFilter(e.target.value)}
        >
          {eras.map((e) => (
            <option key={e} value={e}>
              {e === "All" ? "All Eras" : e}
            </option>
          ))}
        </select>

        <select
          className="filter-select"
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          {types.map((t) => (
            <option key={t} value={t}>
              {t === "All" ? "All Types" : t}
            </option>
          ))}
        </select>
      </div>

      {/* Cards */}
      <div className="monuments-grid">
        {filtered.length > 0 ? (
          filtered.map((m) => (
            <div className="monument-card" key={m.id}>
              <div className="monument-card-image">
                <img src={m.image} alt={m.name} />
                {user && (
                  <button
                    className={`fav-btn ${
                      isFavorite(m.id) ? "active" : ""
                    }`}
                    onClick={() => toggleFavorite(m.id)}
                  >
                    ♥
                  </button>
                )}
              </div>

              <div className="monument-card-body">
                <h3>{m.name}</h3>
                <p className="location">{m.location}</p>
                <p>{m.shortDesc}</p>

                <div className="monument-card-tags">
                  <span className="tag-region">{m.region}</span>
                  <span className="tag-era">{m.era}</span>
                  <span className="tag-type">{m.type}</span>
                </div>

                <div className="monument-card-footer">
                  <span className="year">{m.year}</span>

                  <Link
                    to={`/monument/${m.id}`}
                    className="btn btn-primary"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="no-results">
            <h3>No monuments found</h3>
            <p>Try adjusting your search or filter criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}