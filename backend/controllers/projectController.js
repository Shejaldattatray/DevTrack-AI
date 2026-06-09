const Project =
require("../models/Project");

const {
  generateTasks,
} = require(
  "../services/aiService"
);

const createProject =
async (req, res) => {

  try {

    const {
      title,
      description,
    } = req.body;

    const project =
    await Project.create({

      title,
      description,

      user: req.user.id,

    });

    res.status(201).json(
      project
    );

  } catch (error) {

    res.status(500).json({
      message:
      error.message,
    });

  }
};

const getProjects = async (req, res) => {

  try {

    const projects =
      await Project.find({
        user: req.user.id,
      });

    res.status(200).json(
      projects
    );

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

const generateProjectTasks =
async (req, res) => {

  try {

    const {
      title,
    } = req.body;

    const tasks =
      await generateTasks(
        title
      );

    res.status(200).json({
      tasks,
    });

  } catch (error) {

    res.status(500).json({
      message:
        error.message,
    });

  }

};

module.exports = {
  createProject,
  getProjects,
  generateProjectTasks,
};