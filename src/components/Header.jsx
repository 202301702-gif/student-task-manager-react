import React from "react";
import { useTheme } from "../context/ThemeContext";

function Header() {
  const { darkMode } = useTheme();

  return (
    <header
      className={
        darkMode
          ? "bg-dark text-white border-bottom py-3"
          : "bg-white border-bottom py-3"
      }
    >
      <div className="container">
        <h2 className="mb-1">
          Student Task Manager
        </h2>

        <p className={darkMode ? "text-light mb-0" : "text-muted mb-0"}>
          Organize your tasks and manage your courses.
        </p>
      </div>
    </header>
  );
}

export default Header;