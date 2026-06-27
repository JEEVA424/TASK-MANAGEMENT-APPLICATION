const express = require("express");
const router = express.Router();
const Task = require("./Task");
const authMiddleware = require("./authMiddleware");

// Get all tasks
router.get("/", authMiddleware, async (req, res) => {
  const tasks = await Task.find({ user: req.user });
  res.json(tasks);
});

// Create task
router.post("/", authMiddleware, async (req, res) => {
  const task = await Task.create({ ...req.body, user: req.user });
  res.json(task);
});

// Update task
router.put("/:id", authMiddleware, async (req, res) => {
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(task);
});

// Delete task
router.delete("/:id", authMiddleware, async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ msg: "Task deleted" });
});

module.exports = router;