const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Temporary in-memory task storage
let tasks = [];

// Home Route
app.get("/", (req, res) => {
  res.send("Task Manager API Running");
});

// GET all tasks
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// CREATE task
app.post("/tasks", (req, res) => {
  const newTask = {
    id: Date.now(),
    title: req.body.title,
    completed: false,
  };

  tasks.push(newTask);

  res.json(newTask);
});

// TOGGLE task completion
app.put("/tasks/:id", (req, res) => {
  tasks = tasks.map((task) => {
    if (task.id == req.params.id) {
      return {
        ...task,
        completed: !task.completed,
      };
    }

    return task;
  });

  res.json({
    message: "Task updated",
  });
});

// DELETE task
app.delete("/tasks/:id", (req, res) => {
  tasks = tasks.filter((task) => task.id != req.params.id);

  res.json({
    message: "Task deleted successfully",
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});