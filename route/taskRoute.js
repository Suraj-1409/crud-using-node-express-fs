const express = require("express");
const { addTask, taskData, viewTask, editTask, deletedTask, updatedTask } = require("../controller/taskController");
const router = express.Router();

// add task
router.get("/add-task", addTask);

// save task
router.post("/task-data", taskData);

// view tasks
router.get("/view-task", viewTask);

// edit task
router.get("/edit/:id", editTask);

// update task
router.post("/update/:id", updatedTask);

// delete task
router.get("/delete/:id", deletedTask);



module.exports = router;