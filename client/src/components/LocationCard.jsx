import { Link } from "react-router-dom";

function LocationCard({ location }) {
  return (
    <article className="simple-location-card">
      <div className="simple-location-card__top">
        <div>
          <h3>{location.name}</h3>
          <p>{location.city}</p>
        </div>
        <span className="status-badge status-badge--free">{location.type}</span>
      </div>

      <p className="helper-text">{location.address}</p>

      <div className="simple-location-card__stats">
        <div className="metric-tile">
          <span className="metric-tile__label">Available Slots</span>
          <strong>{location.availableSlots}</strong>
        </div>
        <div className="metric-tile">
          <span className="metric-tile__label">Total Slots</span>
          <strong>{location.totalSlots}</strong>
        </div>
      </div>

      <Link className="button" to={`/book/${location._id}`}>
        Book This Parking
      </Link>
    </article>
  );
}

export default LocationCard;
