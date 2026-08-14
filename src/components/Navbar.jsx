import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">

      {/* ================= LOGO ================= */}
      <div className="logo">
        Raguraman<span>.</span>
      </div>


      {/* ================= NAVIGATION ================= */}
      <nav className="nav-links">

        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          About
        </NavLink>

        <NavLink
          to="/services"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          Services
        </NavLink>

        <NavLink
          to="/portfolio"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          Portfolio
        </NavLink>

        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          Contact
        </NavLink>

      </nav>

    </header>
  );
}

export default Navbar;