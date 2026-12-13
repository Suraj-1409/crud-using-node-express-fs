
const crypto = require("crypto");
const Task = require("../model/taskModel.js");

// add task
exports.addTask = (req, res) => {
    res.render("user/addTask", {
        title: "Add Task", 
        duplicateTitle: req.query.error === "duplicate"
    });
};


// save task
exports.taskData = (req, res) => {

    console.log("Values from add-task form:", req.body);

    const { title, description, teamMembers, assignmentDate } = req.body;


    if (!title?.trim() || !description?.trim() || !teamMembers || !assignmentDate) {
        return res.status(400);
    }

    if (!Number.isInteger(Number(teamMembers)) || Number(teamMembers) < 1) {
        return res.status(400);
    }

    const taskId = crypto.randomUUID();

    const taskData = new Task(
        taskId,
        title.trim(),
        description.trim(),
        Number(teamMembers),
        assignmentDate,
        ""
    );

    // Save task data
    taskData.saveTask((err, savedTask) => {

        if (err) {

            if (err) {
                console.log("Duplicate task title:", title);
                return res.redirect("/add-task?error=duplicate");
            }

            console.log("Error while saving task:", err);
            return res.status(500);
        }

        console.log("Task saved successfully:", savedTask);

        res.redirect("/view-task");

    });

};


// view all tasks
exports.viewTask = (req, res) => {

    Task.fetchTasks((err, tasks) => {

        if (err) {
            console.log("Error fetching tasks:", err);
            return res.status(500).send("Unable to fetch tasks.");
        }

        res.render("user/viewTask", {
            title: "View Tasks",
            tasks: tasks
        });

    });

};


// edit task
exports.editTask = (req, res) => {

    const taskId = req.params.id;

    Task.editTaskById(taskId, (err, task) => {

        if (err) {
            console.log("Error fetching task:", err);
            return res.status(500);
        }

        if (!task) {
            return res.status(404);
        }

        res.render("user/editTask", {
            title: "Edit Task",
            task: task
        });

    });

};


// update task
exports.updatedTask = (req, res) => {

    console.log("Edited task data:", req.body);

    const taskId = req.params.id;

    const { description, teamMembers, completionDate } = req.body;

    // Validate required fields
    if (!description?.trim() || !teamMembers || !completionDate) {
        return res.status(400);
    }

    // Validate team members
    if (!Number.isInteger(Number(teamMembers)) || Number(teamMembers) < 1) {
        return res.status(400);
    }

    Task.updateTask(taskId, {
        description: description,
        teamMembers: teamMembers,
        completionDate: completionDate
    }, (err, updatedTask) => {

        if (err) {
            console.log("Error while updating task:", err);
            return res.status(500);
        }

        if (!updatedTask) {
            return res.status(404);
        }

        console.log("Task updated successfully:", updatedTask);

        res.redirect("/view-task");

    });

};


// delete task
exports.deletedTask = (req, res) => {

    const taskId = req.params.id;

    Task.deleteTask(taskId, (err, isDeleted) => {

        if (err) {
            console.log("Error while deleting task:", err);
            return res.status(500);
        }

        if (!isDeleted) {
            return res.status(404);
        }

        console.log("Task deleted successfully:", taskId);

        res.redirect("/view-task");

    });

};
