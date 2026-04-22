import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import ParkingVisualization from "../components/ParkingVisualization";

function BookSlotPage() {
  const { locationId } = useParams();
  const [location, setLocation] = useState(null);
  const [slots, setSlots] = useState([]);
  const [selectedSlotId, setSelectedSlotId] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    bookingDate: "",
    startTime: "",
    endTime: "",
    vehicleNumber: ""
  });

  useEffect(() => {
    const loadLocation = async () => {
      try {
        const { data } = await api.get(`/locations/${locationId}`);
        setLocation(data);
      } catch (err) {
        setError(err.response?.data?.message || err.message || "Failed to load location");
      }
    };

    loadLocation();
  }, [locationId]);

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const checkAvailability = async () => {
    setError("");
    setMessage("");

    try {
      const searchParams = new URLSearchParams({
        bookingDate: form.bookingDate,
        startTime: form.startTime,
        endTime: form.endTime
      });

      const { data } = await api.get(`/slots/${locationId}?${searchParams.toString()}`);
      setSlots(data);

      const firstAvailable = data.find((slot) => slot.isAvailableForSelectedTime);
      setSelectedSlotId(firstAvailable?._id || "");
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Failed to check availability");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!selectedSlotId) {
      setError("Please select an available slot.");
      return;
    }

    try {
      const { data } = await api.post("/bookings", {
        ...form,
        location: locationId,
        preferredSlotId: selectedSlotId
      });

      setMessage(`Booking confirmed. Your booking ID is ${data.bookingId}.`);
      setSlots([]);
      setSelectedSlotId("");
      setForm({
        bookingDate: "",
        startTime: "",
        endTime: "",
        vehicleNumber: ""
      });
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Booking failed");
    }
  };

  return (
    <div className="page-stack">
      <section className="section-shell section-shell--light">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Book Parking</p>
            <h1 className="page-title page-title--dark">{location?.name || "Parking Deck"}</h1>
          </div>
        </div>
        {location && (
          <p className="helper-text">
            {location.address}, {location.city}
          </p>
        )}
      </section>

      <section className="booking-layout booking-layout--simple">
        <div className="card card--simple">
          {message && <p className="message message--success">{message}</p>}
          {error && <p className="message message--error">{error}</p>}

          <form className="form-card form-card--grid" onSubmit={handleSubmit}>
            <label className="field">
              <span>Date</span>
              <input name="bookingDate" type="date" value={form.bookingDate} onChange={handleChange} required />
            </label>
            <label className="field">
              <span>Start time</span>
              <input name="startTime" type="time" value={form.startTime} onChange={handleChange} required />
            </label>
            <label className="field">
              <span>End time</span>
              <input name="endTime" type="time" value={form.endTime} onChange={handleChange} required />
            </label>
            <label className="field">
              <span>Vehicle number</span>
              <input
                name="vehicleNumber"
                value={form.vehicleNumber}
                onChange={handleChange}
                placeholder="AP09AB1234"
                required
              />
            </label>

            <div className="hero-actions field--wide">
              <button className="button button--ghost" type="button" onClick={checkAvailability}>
                Check Availability
              </button>
              <button className="button" type="submit">
                Confirm Booking
              </button>
            </div>
          </form>
        </div>

        <div className="card card--simple">
          <div className="panel-heading">
            <div>
              <p className="section-kicker">Slot View</p>
              <h3>Select a free parking slot</h3>
            </div>
          </div>
          <ParkingVisualization
            slots={slots}
            selectedSlotId={selectedSlotId}
            onSelect={setSelectedSlotId}
            title="Available Slots"
            caption="Green slots are available"
          />
        </div>
      </section>
    </div>
  );
}

export default BookSlotPage;
