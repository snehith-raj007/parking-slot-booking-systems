import { useEffect, useState } from "react";
import api from "../services/api";
import BookingTable from "../components/BookingTable";

function ManageBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const { data } = await api.get("/bookings");
        setBookings(data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load bookings");
      }
    };

    fetchBookings();
  }, []);

  const activeCount = bookings.filter((booking) => booking.bookingStatus === "booked").length;

  return (
    <div className="page-stack">
      <section className="section-shell section-shell--hero">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Booking Ledger</p>
            <h1 className="page-title">Monitor the full platform reservation history.</h1>
          </div>
        </div>

        <div className="hero-stat-grid hero-stat-grid--compact">
          <div className="hero-stat">
            <span className="hero-stat__label">Total bookings</span>
            <strong>{bookings.length}</strong>
          </div>
          <div className="hero-stat">
            <span className="hero-stat__label">Active bookings</span>
            <strong>{activeCount}</strong>
          </div>
        </div>
      </section>

      <section className="section-shell">
        {error && <p className="message message--error">{error}</p>}
        <BookingTable bookings={bookings} showUser />
      </section>
    </div>
  );
}

export default ManageBookingsPage;
