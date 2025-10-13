import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "./todoStore";
import { addTask, toggleTask, deleteTask } from "./todoSlice";
import { useTheme } from "./themeContext";

function TodoRedux() {
  const [newTask, setNewTask] = useState("");
  const tasks = useSelector((state: RootState) => state.todos.tasks);
  const dispatch = useDispatch<AppDispatch>();
  const { theme, toggleTheme } = useTheme();

  const handleAdd = () => {
    dispatch(addTask(newTask));
    setNewTask("");
  };

  return (
    <div className={`container py-5 ${theme === "dark" ? "text-light" : "text-dark"}`} style={{ maxWidth: "600px" }}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="fw-bold">Redux Todo App</h1>
        <button
          className={`btn btn-${theme === "dark" ? "light" : "dark"}`}
          onClick={toggleTheme}
        >
          {theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      <div className="input-group mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Enter a new task"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button className="btn btn-primary" onClick={handleAdd}>
          Add
        </button>
      </div>

      {tasks.length === 0 ? (
        <div className={`alert ${theme === "dark" ? "alert-secondary" : "alert-info"} text-center`}>
          No tasks yet!
        </div>
      ) : (
        <ul className="list-group">
          {tasks.map((task) => (
            <li
              key={task.id}
              className={`list-group-item d-flex justify-content-between align-items-center ${
                theme === "dark" ? "bg-secondary text-light" : ""
              }`}
            >
              <span
                role="button"
                onClick={() => dispatch(toggleTask(task.id))}
                className={task.done ? "text-decoration-line-through text-muted" : ""}
              >
                {task.text}
              </span>
              <button
                className="btn btn-sm btn-outline-danger"
                onClick={() => dispatch(deleteTask(task.id))}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TodoRedux;