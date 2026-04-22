import { Link, NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navLinkClassName = ({ isActive }) =>
    isActive ? "navbar__link navbar__link--active" : "navbar__link";

  return (
    <header className="navbar-shell">
      <div className="navbar navbar--simple">
        <div className="navbar__brand">
          <Link to="/">
            <span className="navbar__logo">P</span>
            <div>
              <strong>Smart Parking</strong>
              <span className="navbar__subtitle">Responsive booking website</span>
            </div>
          </Link>
        </div>

        <nav className="navbar__links">
          <NavLink className={navLinkClassName} to="/">
            Home
          </NavLink>
          <NavLink className={navLinkClassName} to="/locations">
            Locations
          </NavLink>
          {user && (
            <NavLink className={navLinkClassName} to="/my-bookings">
              My Bookings
            </NavLink>
          )}
          {user?.role === "owner" && (
            <NavLink className={navLinkClassName} to="/owner">
              Owner
            </NavLink>
          )}
          {user?.role === "admin" && (
            <NavLink className={navLinkClassName} to="/admin">
              Admin
            </NavLink>
          )}
        </nav>

        <div className="navbar__auth">
          {user ? (
            <>
              <span className="welcome-text">Hi, {user.name}</span>
              <button className="button button--ghost" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className="button button--ghost" to="/login">
                Login
              </Link>
              <Link className="button" to="/register">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
