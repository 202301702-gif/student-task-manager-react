import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="page-container text-center">
      <div className="content-card">
        <div className="not-found-number">
          404
        </div>

        <h2>Page Not Found</h2>

        <p className="text-muted">
          Sorry, the page you are looking for does not exist.
        </p>

        <Link to="/" className="btn btn-primary">
          Back to Home
        </Link>
      </div>
    </section>
  );
}

export default NotFound;