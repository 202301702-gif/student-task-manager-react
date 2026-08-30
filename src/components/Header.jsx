import React from "react";

function Header({ total }) {
  return (
    <header className="header">
      <div className="header-content">

        <div className="logo">

          <div className="logo-icon">
            ✓
          </div>

          <div>
            <h1>Taskly</h1>
            <p>Student Task Manager</p>
          </div>

        </div>

        <div className="task-counter">
          {total} {total === 1 ? "Task" : "Tasks"}
        </div>

      </div>
    </header>
  );
}

export default Header;