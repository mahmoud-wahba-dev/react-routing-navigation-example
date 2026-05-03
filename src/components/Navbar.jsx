import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <ul className="nav-list">
        <li>
          <NavLink
            to="/"
            className={({ isActive }) =>
              `nav-link ${isActive ? "activeClass" : ""}`.trim()
            }
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/services"
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            Services
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/products"
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            Products
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/dashboard/setting"
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            Setting
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/dashboard/profile"
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            Profile
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/protected-page"
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            Protected
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
