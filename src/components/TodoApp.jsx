import { useState, useEffect } from "react";
import TodoForm from "./TodoForm.jsx";
import TodoFilter from "./TodoFilter.jsx";
import TodoItem from "./TodoItem.jsx";
import "../css/Todo.css";

const TodoApp = () => {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text, dueDate) => {
    const newTask = { id: Date.now(), text, dueDate, completed: false };
    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const editTask = (id, newText) => {
    setTasks(
      tasks.map((task) => (task.id === id ? { ...task, text: newText } : task))
    );
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  const pendingCount = tasks.filter((task) => !task.completed).length;

  return (
    <section>
      <h2>To-Do App</h2>
      <TodoForm onAdd={addTask} />
      <TodoFilter filter={filter} setFilter={setFilter} />
      <p className="count">{`${pendingCount} task(s) pending`}</p>

      {filteredTasks.length === 0 ? (
        <p className="empty">No tasks to show.</p>
      ) : (
        <ul className="task-list">
          {filteredTasks.map((task) => (
            <TodoItem
              key={task.id}
              task={task}
              onToggle={toggleTask}
              onDelete={deleteTask}
              onEdit={editTask}
            />
          ))}
        </ul>
      )}
    </section>
  );
};

export default TodoApp;