import { useEffect, useState } from "react";
import api from "../services/api";

const initialForm = {
  name: "",
  address: "",
  city: "",
  type: "mall",
  totalSlots: 1,
  availableSlots: 1
};

function OwnerDashboardPage() {
  const [form, setForm] = useState(initialForm);
  const [locations, setLocations] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadLocations = async () => {
    try {
      const { data } = await api.get("/locations/my");
      setLocations(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load your parking submissions");
    }
  };

  useEffect(() => {
    loadLocations();
  }, []);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    try {
      await api.post("/locations", {
        ...form,
        totalSlots: Number(form.totalSlots),
        availableSlots: Number(form.availableSlots)
      });
      setMessage("Parking slot details submitted for admin approval.");
      setForm(initialForm);
      loadLocations();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit parking location");
    }
  };

  const approvedCount = locations.filter((location) => location.approvalStatus === "approved").length;
  const pendingCount = locations.filter((location) => location.approvalStatus === "pending").length;

  return (
    <div className="page-stack">
      <section className="section-shell section-shell--hero">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Owner Operations Hub</p>
            <h1 className="page-title">Submit parking inventory and track approval status visually.</h1>
          </div>
          <p className="helper-text">
            Owners can add parking deck details while admins control which facilities go live.
          </p>
        </div>

        <div className="hero-stat-grid hero-stat-grid--compact">
          <div className="hero-stat">
            <span className="hero-stat__label">Total submissions</span>
            <strong>{locations.length}</strong>
          </div>
          <div className="hero-stat">
            <span className="hero-stat__label">Approved</span>
            <strong>{approvedCount}</strong>
          </div>
          <div className="hero-stat">
            <span className="hero-stat__label">Pending</span>
            <strong>{pendingCount}</strong>
          </div>
        </div>
      </section>

      <section className="grid grid--two">
        <form className="card card--elevated form-card" onSubmit={handleSubmit}>
          <div className="panel-heading">
            <div>
              <p className="section-kicker">New Parking Deck</p>
              <h2>Submit details for review</h2>
            </div>
          </div>

          {message && <p className="message message--success">{message}</p>}
          {error && <p className="message message--error">{error}</p>}

          <label className="field">
            <span>Location name</span>
            <input name="name" value={form.name} onChange={handleChange} required />
          </label>
          <label className="field">
            <span>Address</span>
            <input name="address" value={form.address} onChange={handleChange} required />
          </label>
          <label className="field">
            <span>City</span>
            <input name="city" value={form.city} onChange={handleChange} required />
          </label>
          <label className="field">
            <span>Property type</span>
            <select name="type" value={form.type} onChange={handleChange}>
              <option value="mall">Mall</option>
              <option value="hospital">Hospital</option>
              <option value="college">College</option>
              <option value="office">Office</option>
              <option value="other">Other</option>
            </select>
          </label>
          <label className="field">
            <span>Total slots</span>
            <input name="totalSlots" type="number" min="1" value={form.totalSlots} onChange={handleChange} required />
          </label>
          <label className="field">
            <span>Slots currently free</span>
            <input
              name="availableSlots"
              type="number"
              min="0"
              value={form.availableSlots}
              onChange={handleChange}
              required
            />
          </label>

          <button className="button" type="submit">
            Submit Parking Deck
          </button>
        </form>

        <div className="card card--elevated">
          <div className="panel-heading">
            <div>
              <p className="section-kicker">Submission Tracker</p>
              <h2>My parking locations</h2>
            </div>
          </div>

          {!locations.length && <p className="empty-state">No submissions yet.</p>}
          <div className="stack-list">
            {locations.map((location) => (
              <article className="stack-card" key={location._id}>
                <div className="stack-card__top">
                  <div>
                    <h3>{location.name}</h3>
                    <p>{location.city}</p>
                  </div>
                  <span className={`status-badge status-badge--${location.approvalStatus}`}>
                    {location.approvalStatus}
                  </span>
                </div>
                <p>{location.address}</p>
                <p className="helper-text">
                  {location.availableSlots} of {location.totalSlots} slots currently free
                </p>
                {location.approvalNote && <p className="note-box note-box--inline">{location.approvalNote}</p>}
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default OwnerDashboardPage;
