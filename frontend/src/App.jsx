import { useState, useEffect, } from "react";
import { api } from "./api";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load tasks on page load
// Load tasks on page load
  useEffect(() => {
    const loadTasks = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await api.getTasks();
        setTasks(data);
      } catch {
        setError("Could not connect to server. Is the backend running?");
      } finally {
        setLoading(false);
      }
    };

    loadTasks();
  }, []);

  // Add task
  const handleAdd = async (title) => {
    try {
      const newTask = await api.createTask(title);
      setTasks((prev) => [...prev, newTask]);
    } catch {
      setError("Failed to add task.");
    }
  };

  // Delete task
  const handleDelete = async (id) => {
    try {
      await api.deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch {
      setError("Failed to delete task.");
    }
  };

  // Toggle complete
  const handleToggle = async (id) => {
    try {
      const updated = await api.toggleTask(id);
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    } catch {
      setError("Failed to update task.");
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-accent" />
        <h1 className="app-title">
          Task<span className="accent">Flow</span>
        </h1>
        <p className="app-subtitle">Simple. Fast. Done.</p>
      </header>

      <main className="app-main">
        <TaskInput onAdd={handleAdd} />

        {error && (
          <div className="error-banner">⚠ {error}</div>
        )}

        {loading ? (
          <div className="loading">Loading tasks...</div>
        ) : (
          <TaskList
            tasks={tasks}
            onDelete={handleDelete}
            onToggle={handleToggle}
          />
        )}
      </main>

      <footer className="app-footer">
        <span>{tasks.length} task{tasks.length !== 1 ? "s" : ""} total</span>
        <span>·</span>
        <span>{tasks.filter((t) => t.completed).length} completed</span>
      </footer>
    </div>
  );
}

export default App;