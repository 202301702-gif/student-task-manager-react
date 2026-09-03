import React from "react";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

import ThemeToggle from "./ThemeToggle";
import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const cartItems = useSelector((state) => state.cart.items);

  const { darkMode } = useTheme();

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav
      className={`navbar navbar-expand-lg ${
        darkMode ? "navbar-dark bg-dark" : "navbar-dark bg-primary"
      }`}
    >
      <div className="container">
        <NavLink className="navbar-brand fw-bold" to="/">
          Student Task Manager
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <div className="navbar-nav ms-auto align-items-lg-center">
            <NavLink className="nav-link" to="/">
              Home
            </NavLink>

            <NavLink className="nav-link" to="/tasks">
              Tasks
            </NavLink>

            <NavLink className="nav-link" to="/products">
              Products
            </NavLink>

            <NavLink className="nav-link" to="/about">
              About
            </NavLink>

            <NavLink className="nav-link" to="/contact">
              Contact
            </NavLink>

            <span className="nav-link">
              🛒 Cart: {cartCount}
            </span>

            <div className="ms-lg-2 mt-2 mt-lg-0">
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;