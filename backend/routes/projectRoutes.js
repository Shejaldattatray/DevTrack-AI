const express = require("express");

const router = express.Router();

const protect =
  require("../middleware/authMiddleware");

const {
  createProject,
  getProjects,
  generateProjectTasks,
} = require(
  "../controllers/projectController"
);

router.post(
  "/",
  protect,
  createProject
);

router.get(
  "/",
  protect,
  getProjects
);

router.post(
  "/generate-tasks",
  protect,
  generateProjectTasks
);

module.exports = router;