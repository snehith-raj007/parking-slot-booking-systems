import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get("/admin/dashboard");
        setStats(data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load admin dashboard");
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="page-stack">
      <section className="section-shell section-shell--hero">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Admin Control Room</p>
            <h1 className="page-title">Review parking operators and monitor the entire network.</h1>
          </div>
          <div className="hero-actions">
            <Link className="button" to="/admin/owner-approvals">
              Open Approval Queue
            </Link>
            <Link className="button button--ghost" to="/admin/bookings">
              View Booking Ledger
            </Link>
          </div>
        </div>
      </section>

      {error && <p className="message message--error">{error}</p>}

      {stats && (
        <section className="section-shell">
          <div className="dashboard-grid">
            <div className="summary-card">
              <span>Total users</span>
              <strong>{stats.totalUsers}</strong>
            </div>
            <div className="summary-card">
              <span>Parking locations</span>
              <strong>{stats.totalLocations}</strong>
            </div>
            <div className="summary-card">
              <span>Total slots</span>
              <strong>{stats.totalSlots}</strong>
            </div>
            <div className="summary-card">
              <span>Total bookings</span>
              <strong>{stats.totalBookings}</strong>
            </div>
            <div className="summary-card">
              <span>Pending approvals</span>
              <strong>{stats.pendingOwnerApprovals}</strong>
            </div>
          </div>

          <div className="grid grid--two">
            <article className="card card--elevated">
              <p className="section-kicker">Admin Responsibilities</p>
              <h3>Approval and visibility</h3>
              <p>
                Admin reviews owner-submitted parking decks, approves or rejects them, and keeps an
                eye on live bookings across the system.
              </p>
            </article>

            <article className="card card--elevated">
              <p className="section-kicker">Recent activity</p>
              <h3>Latest bookings</h3>
              <ul className="feature-list">
                {stats.recentBookings.map((booking) => (
                  <li key={booking._id}>
                    {booking.bookingId} - {booking.user?.name} - {booking.location?.name} -{" "}
                    {booking.slot?.slotNumber}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </section>
      )}
    </div>
  );
}

export default AdminDashboardPage;
