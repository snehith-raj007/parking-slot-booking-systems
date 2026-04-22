import { Link } from "react-router-dom";

function HomePage() {
  return (
    <div className="page-stack">
      <section className="hero-simple">
        <div className="hero-simple__content">
          <p className="section-kicker">Smart Parking Made Simple</p>
          <h1>Find a slot, book in seconds, and park without the stress.</h1>
          <p className="hero-text">
            A clean and responsive parking website for drivers, owners, and admins. Check parking
            availability, reserve a slot, and manage bookings from one place.
          </p>
          <div className="hero-actions">
            <Link className="button" to="/locations">
              View Parking Locations
            </Link>
            <Link className="button button--ghost" to="/register">
              Create Account
            </Link>
          </div>
        </div>

        <div className="hero-simple__card">
          <h3>Why use this platform?</h3>
          <div className="simple-feature-list">
            <div className="simple-feature">
              <strong>Live availability</strong>
              <p>See which parking spaces are free before you arrive.</p>
            </div>
            <div className="simple-feature">
              <strong>Fast booking</strong>
              <p>Choose a slot and reserve it with your vehicle details.</p>
            </div>
            <div className="simple-feature">
              <strong>Owner approval flow</strong>
              <p>Parking owners submit their spaces and admin reviews them.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="section-heading">
          <div>
            <p className="section-kicker">How It Works</p>
            <h2>Simple workflow for every user</h2>
          </div>
        </div>

        <div className="grid">
          <article className="simple-card">
            <span className="step-badge">01</span>
            <h3>Driver</h3>
            <p>Browse parking locations, choose date and time, and reserve a free slot.</p>
          </article>
          <article className="simple-card">
            <span className="step-badge">02</span>
            <h3>Owner</h3>
            <p>Submit parking location details and wait for admin approval.</p>
          </article>
          <article className="simple-card">
            <span className="step-badge">03</span>
            <h3>Admin</h3>
            <p>Review requests, approve owners, and monitor bookings across the system.</p>
          </article>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
