import { useEffect, useState } from "react";
import api from "../services/api";
import BookingTable from "../components/BookingTable";

function MyBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState("");

  const loadBookings = async () => {
    try {
      const { data } = await api.get("/bookings/my");
      setBookings(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load bookings");
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const cancelBooking = async (bookingId) => {
    try {
      await api.put(`/bookings/${bookingId}/cancel`);
      loadBookings();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to cancel booking");
    }
  };

  const activeCount = bookings.filter((booking) => booking.bookingStatus === "booked").length;
  const cancelledCount = bookings.filter((booking) => booking.bookingStatus === "cancelled").length;

  return (
    <div className="page-stack">
      <section className="section-shell section-shell--hero">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Driver Dashboard</p>
            <h1 className="page-title">Track every reservation from one responsive control panel.</h1>
          </div>
          <p className="helper-text">
            Review active trips, cancelled bookings, and timing details without leaving the app.
          </p>
        </div>

        <div className="hero-stat-grid hero-stat-grid--compact">
          <div className="hero-stat">
            <span className="hero-stat__label">Total bookings</span>
            <strong>{bookings.length}</strong>
          </div>
          <div className="hero-stat">
            <span className="hero-stat__label">Active</span>
            <strong>{activeCount}</strong>
          </div>
          <div className="hero-stat">
            <span className="hero-stat__label">Cancelled</span>
            <strong>{cancelledCount}</strong>
          </div>
        </div>
      </section>

      <section className="section-shell">
        {error && <p className="message message--error">{error}</p>}
        <BookingTable bookings={bookings} />

        <div className="actions-list">
          {bookings
            .filter((booking) => booking.bookingStatus === "booked")
            .map((booking) => (
              <button
                className="button button--ghost"
                key={booking._id}
                onClick={() => cancelBooking(booking._id)}
              >
                Cancel {booking.bookingId}
              </button>
            ))}
        </div>
      </section>
    </div>
  );
}

export default MyBookingsPage;
