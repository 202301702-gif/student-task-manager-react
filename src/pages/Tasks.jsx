import React, { useEffect, useState } from "react";

import Header from "../components/Header";
import Stats from "../components/Stats";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

import useLocalStorage from "../hooks/useLocalStorage";

const initialTasks = [
  {
    id: 1,
    title: "Study React Hooks",
    category: "Study",
    completed: false,
  },
  {
    id: 2,
    title: "Finish HTML Assignment",
    category: "Assignment",
    completed: true,
  },
];

function Tasks() {
  const [tasks, setTasks] = useLocalStorage(
    "student-tasks",
    initialTasks
  );

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    document.title = "Student Task Manager";
  }, []);

  const addTask = (title, category) => {
    const newTask = {
      id: Date.now(),
      title,
      category,
      completed: false,
    };

    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed,
            }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(
      tasks.filter((task) => task.id !== id)
    );
  };

  const clearCompleted = () => {
    setTasks(
      tasks.filter((task) => !task.completed)
    );
  };

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      (filter === "Completed" && task.completed) ||
      (filter === "Pending" && !task.completed);

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="app-container">

      <Header />

      <main className="container py-4">

        <div className="intro-card mb-4">
          <h2>Manage Your Tasks</h2>

          <p>
            Add, complete and organize your daily
            student tasks easily.
          </p>
        </div>

        <Stats
          total={tasks.length}
          completed={completedCount}
          pending={tasks.length - completedCount}
        />

        <TaskForm onAddTask={addTask} />

        <div className="row g-3 align-items-center mb-4">

          <div className="col-md-8">
            <input
              type="text"
              className="form-control"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              style={{ minHeight: "42px" }}
            />
          </div>

          <div className="col-md-4">
            <select
              className="form-select"
              value={filter}
              onChange={(e) =>
                setFilter(e.target.value)
              }
            >
              <option value="All">
                All Tasks
              </option>

              <option value="Completed">
                Completed
              </option>

              <option value="Pending">
                Pending
              </option>
            </select>
          </div>

        </div>

        <TaskList
          tasks={filteredTasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
        />

        {completedCount > 0 && (
          <button
            className="btn btn-outline-danger mt-3"
            onClick={clearCompleted}
          >
            Clear Completed Tasks
          </button>
        )}

      </main>

    </div>
  );
}

export default Tasks;