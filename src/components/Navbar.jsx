
import { NavLink } from "react-router-dom";

function Navbar({ theme, onToggleTheme }) {
  return (
    <nav className="navbar">
      <div className="nav-container">

        <NavLink to="/" className="logo">
          <span className="logo-icon">☀</span>
          WeatherApp
        </NavLink>

        <div className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>

          <NavLink to="/about">
            About
          </NavLink>

          <NavLink to="/contact">
            Contact
          </NavLink>

          <button
            className="theme-button"
            onClick={onToggleTheme}
            aria-label="Switch colour theme"
          >
            {theme === "dark" ? "☀ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
