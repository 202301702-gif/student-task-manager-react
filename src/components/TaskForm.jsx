import React, { useState } from "react";

function TaskForm({ onAddTask }) {

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("College");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      return;
    }

    onAddTask(title.trim(), category);

    setTitle("");
    setCategory("College");
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>

      <div className="input-group">

        <label htmlFor="task">
          Task name
        </label>

        <input
          id="task"
          type="text"
          placeholder="e.g. Study React"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

      </div>

      <div className="input-group category-input">

        <label htmlFor="category">
          Category
        </label>

        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>College</option>
          <option>Study</option>
          <option>Practice</option>
          <option>Personal</option>
        </select>

      </div>

      <button type="submit">
        + Add Task
      </button>

    </form>
  );
}

export default TaskForm;