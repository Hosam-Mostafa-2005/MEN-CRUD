import Task from "../models/task.js";
import asyncWrapper from "../middleware/async.js";

// GET all tasks
const getAllTasks = asyncWrapper(async (req, res) => {
  const tasks = await Task.find({});
  res.status(200).json({ success: true, tasks });
});

// CREATE task
const createTask = asyncWrapper(async (req, res) => {
  if (!req.body || !req.body.name || req.body.name.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Task name is required",
    });
  }

  const task = await Task.create(req.body);
  res.status(201).json({ success: true, task });
});

// GET single task
const getTask = asyncWrapper(async (req, res) => {
  const { id } = req.params;
  const task = await Task.findById(id);
  if (!task) {
    return res
      .status(404)
      .json({ success: false, message: `No task with id: ${id}` });
  }
  res.status(200).json({ success: true, task });
});

// UPDATE task
const updateTask = asyncWrapper(async (req, res) => {
  const { id } = req.params;
  const task = await Task.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!task) {
    return res
      .status(404)
      .json({ success: false, message: `No task with id: ${id}` });
  }

  res.status(200).json({ success: true, task });
});

// DELETE task
const deleteTask = asyncWrapper(async (req, res) => {
  const { id } = req.params;
  const task = await Task.findByIdAndDelete(id);

  if (!task) {
    return res
      .status(404)
      .json({ success: false, message: `No task with id: ${id}` });
  }

  res
    .status(200)
    .json({ success: true, message: "Successfully deleted", task });
});

export { getAllTasks, createTask, getTask, updateTask, deleteTask };
