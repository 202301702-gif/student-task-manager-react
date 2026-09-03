import React from "react";

function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className="card shadow-sm border-0 mb-3">
      <div className="card-body d-flex justify-content-between align-items-center">

        <div>
          <h5
            className={`mb-1 ${
              task.completed ? "text-decoration-line-through text-muted" : ""
            }`}
          >
            {task.title}
          </h5>

          <span className="badge bg-secondary">
            {task.category}
          </span>

          <span
            className={`badge ms-2 ${
              task.completed ? "bg-success" : "bg-warning text-dark"
            }`}
          >
            {task.completed ? "Completed" : "Pending"}
          </span>
        </div>

        <div className="d-flex gap-2">

          <button
            className={`btn btn-sm ${
              task.completed
                ? "btn-outline-warning"
                : "btn-outline-success"
            }`}
            onClick={() => onToggle(task.id)}
          >
            {task.completed ? "Undo" : "Complete"}
          </button>

          <button
            className="btn btn-sm btn-outline-danger"
            onClick={() => onDelete(task.id)}
          >
            Delete
          </button>

        </div>

      </div>
    </div>
  );
}

export default TaskItem;