import React from "react";

function TaskItem({ task, onToggle, onDelete }) {
  const cardStyle = {
    borderLeft: task.completed
      ? "5px solid #198754"
      : "5px solid #0d6efd",
    marginBottom: "12px",
  };

  return (
    <div className="card" style={cardStyle}>
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center gap-3">
          <div>
            <h5
              className={
                task.completed
                  ? "text-decoration-line-through text-muted"
                  : ""
              }
            >
              {task.title}
            </h5>

            <span className="badge bg-secondary">
              {task.category}
            </span>
          </div>

          <div className="d-flex gap-2">
            <button
              className={
                task.completed
                  ? "btn btn-warning"
                  : "btn btn-success"
              }
              onClick={() => onToggle(task.id)}
              style={{ minWidth: "90px" }}
            >
              {task.completed ? "Undo" : "Done"}
            </button>

            <button
              className="btn btn-danger"
              onClick={() => onDelete(task.id)}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TaskItem;