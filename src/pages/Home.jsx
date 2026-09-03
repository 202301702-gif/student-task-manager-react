import React from "react";
import { Link } from "react-router-dom";

import { useTheme } from "../context/ThemeContext";

function Home() {
  const { darkMode } = useTheme();

  return (
    <section className="page-container">
      <div className="hero-card">
        <div>
          <span className="badge bg-primary mb-3">
            ReactJS Assignment 4
          </span>

          <h1>Student Task Manager</h1>

          <p className={darkMode ? "text-light" : ""}>
            Manage your tasks and explore our shopping cart
            using Context API and Redux Toolkit.
          </p>

          <div className="d-flex gap-2 flex-wrap">
            <Link to="/tasks" className="btn btn-primary">
              Open Tasks
            </Link>

            <Link
              to="/products"
              className="btn btn-outline-primary"
            >
              View Products
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;