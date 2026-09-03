import React from "react";

function About() {
  return (
    <section className="page-container">
      <div className="content-card">
        <h1>About Student Task Manager</h1>

        <p>
          Student Task Manager is a React application that helps
          students organize their daily tasks and courses.
        </p>

        <p>
          This version demonstrates global state management using
          Context API and Redux Toolkit.
        </p>

        <div className="row g-3 mt-3">
          <div className="col-md-4">
            <div className="feature-card">
              <h5>Task Management</h5>

              <p>
                Add, complete and manage your student tasks.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="feature-card">
              <h5>Context API</h5>

              <p>
                The theme is shared between different components
                using Context API.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="feature-card">
              <h5>Redux Toolkit</h5>

              <p>
                Redux manages the shopping cart state across the
                application.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;