import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="page-container">

      <section className="hero-section">

        <h1>Welcome to Student Task Manager</h1>

        <p>
          Organize your tasks, track your progress,
          and stay productive.
        </p>

        <div className="home-buttons">

          <Link
            to="/tasks"
            className="btn btn-primary"
          >
            Manage My Tasks
          </Link>

          <Link
            to="/contact"
            className="btn btn-outline-primary"
          >
            Contact Us
          </Link>

        </div>

      </section>

    </div>
  );
}

export default Home;