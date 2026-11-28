import { useState } from "react";

const TodoItem = ({ task, onToggle, onDelete, onEdit }) => {
  const { id, text, dueDate, completed } = task;
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(text);

  let statusText = "Pending";
  if (completed) {
    statusText = "Completed";
  }

  const handleSave = () => {
    if (newText.trim() === "") {
      return;
    }
    onEdit(id, newText);
    setIsEditing(false);
  };

  return (
    <li className="task-item">
      <input
        type="checkbox"
        checked={completed}
        onChange={() => onToggle(id)}
      />

      <div className="task-info">
        {isEditing ? (
          <input
            type="text"
            className="edit-input"
            value={newText}
            onChange={(event) => setNewText(event.target.value)}
          />
        ) : (
          <span className={completed ? "task-text done" : "task-text"}>
            {text}
          </span>
        )}
        <small>
          {statusText}
          {dueDate && ` | Due: ${dueDate}`}
        </small>
      </div>

      <div className="task-buttons">
        {isEditing ? (
          <button className="btn primary" onClick={handleSave}>
            Save
          </button>
        ) : (
          <button className="btn" onClick={() => setIsEditing(true)}>
            Edit
          </button>
        )}
        <button className="btn danger" onClick={() => onDelete(id)}>
          Delete
        </button>
      </div>
    </li>
  );
};

export default TodoItem;
