import { useState } from "react";

const TodoForm = ({ onAdd }) => {
  const [text, setText] = useState("");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (text.trim() === "") {
      return;
    }

    onAdd(text, dueDate);
    setText("");
    setDueDate("");
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter a new task"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <input
        type="date"
        value={dueDate}
        onChange={(event) => setDueDate(event.target.value)}
      />
      <button type="submit" className="btn primary">
        Add Task
      </button>
    </form>
  );
};

export default TodoForm;