const express = require("express");

const router = express.Router();

const protect =
  require("../middleware/authMiddleware");

const {
  createTask,
  getTasksByProject,
  updateTaskStatus,
} = require(
  "../controllers/taskController"
);

router.post(
  "/",
  protect,
  createTask
);

router.get(
  "/:projectId",
  protect,
  getTasksByProject
);

router.put(
  "/:id",
  protect,
  updateTaskStatus
);

module.exports = router;