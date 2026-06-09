const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const authRoutes =
  require("./routes/authRoutes");

const projectRoutes =
  require("./routes/projectRoutes");

const protect =
  require("./middleware/authMiddleware");

const taskRoutes =
require("./routes/taskRoutes");

const app = express();

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/tasks", taskRoutes);

app.get("/api/protected", protect, (req, res) => {
  res.json({
    message: "Protected Route Accessed",
    user: req.user,
  });
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
  });

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
app.use(
  "/api/tasks",
  taskRoutes
);