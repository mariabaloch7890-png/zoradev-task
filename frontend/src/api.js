const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const api = {
  // Fetch all tasks
  getTasks: async () => {
    const res = await fetch(`${BASE_URL}/tasks`);
    if (!res.ok) throw new Error("Failed to fetch tasks");
    return res.json();
  },

  // Create a new task
  createTask: async (title) => {
    const res = await fetch(`${BASE_URL}/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    if (!res.ok) throw new Error("Failed to create task");
    return res.json();
  },

  // Delete a task by ID
  deleteTask: async (id) => {
    const res = await fetch(`${BASE_URL}/tasks/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Failed to delete task");
    return res.json();
  },

  // Toggle task completed status (Bonus)
  toggleTask: async (id) => {
    const res = await fetch(`${BASE_URL}/tasks/${id}/toggle`, {
      method: "PATCH",
    });
    if (!res.ok) throw new Error("Failed to toggle task");
    return res.json();
  },
};