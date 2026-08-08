const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

let tasks = [];

app.get("/", (req, res) => {
  res.send("SyncSpace Backend Running 🚀");
});

app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

app.post("/api/tasks", (req, res) => {
  const task = {
    id: Date.now(),
    title: req.body.title,
    status: "Todo"
  };

  tasks.push(task);
  res.json(task);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});