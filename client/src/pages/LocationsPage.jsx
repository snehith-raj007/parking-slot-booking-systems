import { useEffect, useState } from "react";
import api from "../services/api";
import LocationCard from "../components/LocationCard";

function LocationsPage() {
  const [locations, setLocations] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchLocations = async () => {
      try {
        const { data } = await api.get("/locations");
        setLocations(data);
      } catch (err) {
        setError(err.response?.data?.message || err.message || "Failed to load locations");
      } finally {
        setLoading(false);
      }
    };

    fetchLocations();
  }, []);

  const filteredLocations = locations.filter((location) =>
    `${location.name} ${location.city} ${location.address}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <div className="page-stack">
      <section className="section-shell section-shell--light">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Parking Locations</p>
            <h1 className="page-title page-title--dark">Choose a place and book your slot</h1>
          </div>
          <p className="helper-text">Simple, responsive listing of approved parking spaces.</p>
        </div>

        <input
          className="filter-bar__input"
          placeholder="Search by name, city, or address"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </section>

      <section className="section-shell">
        {loading && <p className="helper-text">Loading locations...</p>}
        {error && <p className="message message--error">{error}</p>}
        {!loading && !filteredLocations.length && (
          <div className="empty-panel">
            <h3>No locations found</h3>
            <p>Try another search term.</p>
          </div>
        )}

        <div className="grid location-grid">
          {filteredLocations.map((location) => (
            <LocationCard key={location._id} location={location} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default LocationsPage;
