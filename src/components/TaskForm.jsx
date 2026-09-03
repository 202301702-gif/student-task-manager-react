import React, { useState } from "react";

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Study");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Please enter a task title.");
      return;
    }

    onAddTask(title.trim(), category);

    setTitle("");
    setCategory("Study");
    setError("");
  };

  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-body">

        <h4 className="mb-3">Add New Task</h4>

        <form onSubmit={handleSubmit}>
          <div className="row g-3">

            <div className="col-md-7">
              <label className="form-label">Task Title</label>

              <input
                type="text"
                className={`form-control ${
                  error ? "is-invalid" : ""
                }`}
                placeholder="Enter your task..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              {error && (
                <div className="invalid-feedback">
                  {error}
                </div>
              )}
            </div>

            <div className="col-md-3">
              <label className="form-label">Category</label>

              <select
                className="form-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="Study">Study</option>
                <option value="Assignment">Assignment</option>
                <option value="Personal">Personal</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="col-md-2 d-flex align-items-end">
              <button
                type="submit"
                className="btn btn-primary w-100"
              >
                Add Task
              </button>
            </div>

          </div>
        </form>

      </div>
    </div>
  );
}

export default TaskForm;