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

function ManageLocationsPage() {
  const [locations, setLocations] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");

  const loadLocations = async () => {
    try {
      const { data } = await api.get("/locations");
      setLocations(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load locations");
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
    setError("");

    try {
      await api.post("/locations", {
        ...form,
        totalSlots: Number(form.totalSlots),
        availableSlots: Number(form.availableSlots)
      });
      setForm(initialForm);
      loadLocations();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create location");
    }
  };

  return (
    <section className="grid grid--two">
      <form className="card form-card" onSubmit={handleSubmit}>
        <h2>Add Location</h2>
        {error && <p className="message message--error">{error}</p>}
        <input name="name" placeholder="Location name" value={form.name} onChange={handleChange} required />
        <input name="address" placeholder="Address" value={form.address} onChange={handleChange} required />
        <input name="city" placeholder="City" value={form.city} onChange={handleChange} required />
        <select name="type" value={form.type} onChange={handleChange}>
          <option value="mall">Mall</option>
          <option value="hospital">Hospital</option>
          <option value="college">College</option>
          <option value="office">Office</option>
          <option value="other">Other</option>
        </select>
        <input
          name="totalSlots"
          type="number"
          min="1"
          value={form.totalSlots}
          onChange={handleChange}
          required
        />
        <input
          name="availableSlots"
          type="number"
          min="1"
          value={form.availableSlots}
          onChange={handleChange}
          required
        />
        <button className="button" type="submit">
          Save Location
        </button>
      </form>

      <div className="card">
        <h2>All Locations</h2>
        <ul className="feature-list">
          {locations.map((location) => (
            <li key={location._id}>
              {location.name} • {location.city} • Slots: {location.availableSlots}/{location.totalSlots}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default ManageLocationsPage;
