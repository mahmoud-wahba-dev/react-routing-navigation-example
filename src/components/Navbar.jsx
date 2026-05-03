import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav>
      <ul>
        <li>
          <div>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "activeClass" : "notActive"
              }
            >
              Home
            </NavLink>
          </div>
          <div>
            <NavLink
              to="/services"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Services
            </NavLink>
          </div>
          <div>
            <NavLink
              to="/products"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Products
            </NavLink>
          </div>

          <div>
            <NavLink
              to="/dashboard/setting"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              setting
            </NavLink>
          </div>

          <div>
            <NavLink
              to="/dashboard/profile"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              profile
            </NavLink>
          </div>

          <div>
            <NavLink
              to="/protected-page"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              protected page
            </NavLink>
          </div>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
