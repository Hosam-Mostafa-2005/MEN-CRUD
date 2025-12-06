import express from "express";
import {
  createTask,
  getAllTasks,
  getTask,
  updateTask,
  deleteTask,
} from "../controllers/task.js";

const router = express.Router();

// /api/tasks
router.route("/").get(getAllTasks).post(createTask);

// /api/tasks/:id
router.route("/:id").get(getTask).patch(updateTask).delete(deleteTask);

export default router;
