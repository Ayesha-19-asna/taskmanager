import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  // Fetch tasks
  const fetchTasks = async () => {
    const res = await axios.get("http://localhost:5000/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add task
  const addTask = async () => {
    if (!title) return;

    await axios.post("http://localhost:5000/tasks", {
      title,
    });

    setTitle("");
    fetchTasks();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Task Manager</h1>

      <input
        type="text"
        placeholder="Enter task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button onClick={addTask}>Add Task</button>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <span
              style={{
                textDecoration: task.completed
                  ? "line-through"
                  : "none",
                marginRight: "10px",
              }}
            >
              {task.title}
            </span>

            <button
              onClick={async () => {
                await axios.put(
                  `http://localhost:5000/tasks/${task.id}`
                );
                fetchTasks();
              }}
            >
              {task.completed ? "Undo" : "Complete"}
            </button>

            <button
              onClick={async () => {
                await axios.delete(
                  `http://localhost:5000/tasks/${task.id}`
                );
                fetchTasks();
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;