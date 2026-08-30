import React from "react";
function TaskItem({ task, onToggle, onDelete }) {

  return (
    <div
      className={`task-item ${
        task.completed ? "done" : ""
      }`}
    >

      <div className="task-main">

        <button
          className={`check-btn ${
            task.completed ? "checked" : ""
          }`}
          onClick={() => onToggle(task.id)}
        >
          {task.completed ? "✓" : ""}
        </button>

        <div>

          <h4>
            {task.title}
          </h4>

          <span className="category">
            {task.category}
          </span>

        </div>

      </div>

      <div className="task-actions">

        <span className="status">
          {task.completed
            ? "Completed"
            : "In progress"}
        </span>

        <button
          className="delete-btn"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default TaskItem;