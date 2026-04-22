import { useEffect, useState } from "react";
import api from "../services/api";

function ManageSlotsPage() {
  const [locations, setLocations] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState("");
  const [slots, setSlots] = useState([]);
  const [form, setForm] = useState({ slotNumber: "", status: "available" });
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchLocations = async () => {
      try {
        const { data } = await api.get("/locations");
        setLocations(data);
        if (data.length) {
          setSelectedLocation(data[0]._id);
        }
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load locations");
      }
    };

    fetchLocations();
  }, []);

  useEffect(() => {
    if (!selectedLocation) return;

    const fetchSlots = async () => {
      try {
        const { data } = await api.get(`/slots/${selectedLocation}`);
        setSlots(data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load slots");
      }
    };

    fetchSlots();
  }, [selectedLocation]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      await api.post("/slots", {
        location: selectedLocation,
        slotNumber: form.slotNumber,
        status: form.status
      });
      setForm({ slotNumber: "", status: "available" });
      const { data } = await api.get(`/slots/${selectedLocation}`);
      setSlots(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create slot");
    }
  };

  return (
    <section className="grid grid--two">
      <form className="card form-card" onSubmit={handleSubmit}>
        <h2>Manage Slots</h2>
        {error && <p className="message message--error">{error}</p>}
        <select value={selectedLocation} onChange={(e) => setSelectedLocation(e.target.value)}>
          {locations.map((location) => (
            <option key={location._id} value={location._id}>
              {location.name}
            </option>
          ))}
        </select>
        <input
          placeholder="Slot Number"
          value={form.slotNumber}
          onChange={(e) => setForm({ ...form, slotNumber: e.target.value })}
          required
        />
        <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
          <option value="available">Available</option>
          <option value="occupied">Occupied</option>
          <option value="booked">Booked</option>
        </select>
        <button className="button" type="submit">
          Add Slot
        </button>
      </form>

      <div className="card">
        <h2>Slot List</h2>
        <ul className="feature-list">
          {slots.map((slot) => (
            <li key={slot._id}>
              {slot.slotNumber} • {slot.status}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default ManageSlotsPage;
