import React, { useState } from "react";
import Header from "./components/Header";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import Stats from "./components/Stats";

function App() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Finish React assignment",
      category: "College",
      completed: false
    },
    {
      id: 2,
      title: "Review JavaScript ES6",
      category: "Study",
      completed: true
    },
    {
      id: 3,
      title: "Practice CSS",
      category: "Practice",
      completed: false
    }
  ]);

  const addTask = (title, category) => {
    const newTask = {
      id: Date.now(),
      title: title,
      category: category,
      completed: false
    };

    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  return (
    <div className="app">
      <Header total={tasks.length} />

      <main className="container">

        <section className="intro">
          <div>
            <p className="small-title">MY PRODUCTIVITY</p>

            <h2>Stay on top of your tasks</h2>

            <p className="description">
              Add your tasks, organize them and keep track
              of what you have finished.
            </p>
          </div>

          <Stats
            total={tasks.length}
            completed={completedCount}
          />
        </section>

        <TaskForm onAddTask={addTask} />

        <section className="tasks-section">

          <div className="section-heading">
            <h3>My Tasks</h3>

            <span>
              {tasks.length} tasks
            </span>
          </div>

          {tasks.length === 0 ? (
            <div className="empty-box">
              No tasks yet. Add your first task!
            </div>
          ) : (
            <TaskList
              tasks={tasks}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          )}

          {completedCount > 0 && (
            <p className="completed-message">
              Great! You have completed {completedCount} task
              {completedCount > 1 && "s"}.
            </p>
          )}

        </section>

      </main>
    </div>
  );
}

export default App;