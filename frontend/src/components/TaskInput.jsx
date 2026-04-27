import { useState } from "react";

function TaskInput({ onAdd }) {
  const [value, setValue] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;

    setSubmitting(true);
    await onAdd(trimmed);
    setValue("");
    setSubmitting(false);
  };

  return (
    <div className="task-input-wrapper">
      <input
        type="text"
        className="task-input"
        placeholder="What needs to be done?"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSubmit(e)}
        disabled={submitting}
        maxLength={200}
      />
      <button
        className="add-btn"
        onClick={handleSubmit}
        disabled={submitting || !value.trim()}
      >
        {submitting ? "Adding..." : "Add"}
      </button>
    </div>
  );
}

export default TaskInput;