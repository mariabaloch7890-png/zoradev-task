function TaskItem({ task, onDelete, onToggle }) {
  return (
    <li className={`task-item ${task.completed ? "completed" : ""}`}>
      {/* Toggle button (Bonus) */}
      <button
        className="toggle-btn"
        onClick={() => onToggle(task.id)}
        title={task.completed ? "Mark incomplete" : "Mark complete"}
        aria-label="Toggle completion"
      >
        <span className="toggle-icon">{task.completed ? "✓" : ""}</span>
      </button>

      {/* Task title */}
      <span className="task-title">{task.title}</span>

      {/* Delete button */}
      <button
        className="delete-btn"
        onClick={() => onDelete(task.id)}
        title="Delete task"
        aria-label="Delete task"
      >
        ✕
      </button>
    </li>
  );
}

function TaskList({ tasks, onDelete, onToggle }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon">✦</span>
        <p>No tasks yet. Add one above.</p>
      </div>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </ul>
  );
}

export default TaskList;