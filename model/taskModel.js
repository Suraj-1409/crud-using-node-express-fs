const fileSystem = require("fs");
const path = require("path");

const fileLocation = path.join(__dirname, "..", "data", "tasks.json");

module.exports = class Task {

    constructor(id, title, description, teamMembers, assignmentDate, completionDate) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.teamMembers = teamMembers;
        this.assignmentDate = assignmentDate;
        this.completionDate = completionDate;
    }


    // save task
    saveTask(callback) {

        fileSystem.readFile(fileLocation, (err, fileContent) => {

            if (err) {
                return callback(err);
            }

            try {
                const tasksArray = JSON.parse(fileContent);

                // Check duplicate task title
                const duplicate = tasksArray.some(
                    task => task.title.trim().toLowerCase() ===
                    this.title.trim().toLowerCase()
                );

                if (duplicate) {
                    console.log("DUPLICATE_TITLE");
                    return callback(duplicate);
                }

                console.log("Task data to be added:", this);

                tasksArray.push(this);

                fileSystem.writeFile(
                    fileLocation,
                    JSON.stringify(tasksArray, null, 2),
                    (err) => {

                        if (err) {
                            console.log("Error while writing task data:", err);
                            return callback(err);
                        }

                        console.log("Task saved successfully");
                        callback(null, this);
                    }
                );

            } catch (error) {
                console.log("Error while processing task data:", error);
                callback(error);
            }
        });
    }


    // fetch all tasks
    static fetchTasks(callback) {

        fileSystem.readFile(fileLocation, (err, fileContent) => {

            if (err) {
                return callback(err, []);
            }

            try {
                const tasksArray = JSON.parse(fileContent);

                // Sort tasks by assignment date (latest first)
                tasksArray.sort(
                    (a, b) =>
                    new Date(b.assignmentDate) - new Date(a.assignmentDate)
                );

                callback(null, tasksArray);

            } catch (error) {
                console.log("Error while parsing task data:", error);
                callback(error, []);
            }
        });
    }


    // edit task by id
    static editTaskById(id, callback) {

        fileSystem.readFile(fileLocation, (err, fileContent) => {

            if (err) {
                return callback(err, null);
            }

            try {
                const tasksArray = JSON.parse(fileContent);

                const task = tasksArray.find(
                    task => task.id === id
                );

                if (!task) {
                    console.log("Task not found with id:", id);
                    return callback(null, null);
                }

                callback(null, task);

            } catch (error) {
                console.log("Error while parsing task data:", error);
                callback(error, null);
            }
        });
    }


    // update task by id
    static updateTask(id, updatedTask, callback) {

        fileSystem.readFile(fileLocation, (err, fileContent) => {

            if (err) {
                return callback(err);
            }

            try {
                const tasksArray = JSON.parse(fileContent);

                const index = tasksArray.findIndex(
                    task => task.id === id
                );

                if (index === -1) {
                    console.log("Task not found");
                    return callback(null, false);
                }

                // Title and assignmentDate are not editable
                const newValue = {
                    ...tasksArray[index],
                    description: updatedTask.description.trim(),
                    teamMembers: Number(updatedTask.teamMembers),
                    completionDate: updatedTask.completionDate
                };

                tasksArray.splice(index, 1, newValue);

                console.log("Updated task details:", newValue);

                fileSystem.writeFile(
                    fileLocation,
                    JSON.stringify(tasksArray, null, 2),
                    (err) => {

                        if (err) {
                            console.log("Error while writing updated task data:", err);
                            return callback(err);
                        }

                        console.log("Task updated successfully");
                        callback(null, newValue);
                    }
                );

            } catch (error) {
                console.log("Error while parsing task data:", error);
                callback(error);
            }
        });
    }


    // delete task by id
    static deleteTask(id, callback) {

        fileSystem.readFile(fileLocation, (err, fileContent) => {

            if (err) {
                return callback(err);
            }

            try {
                const tasksArray = JSON.parse(fileContent);

                const index = tasksArray.findIndex(
                    task => task.id === id
                );

                if (index === -1) {
                    console.log("Task not found with id:", id);
                    return callback(null, false);
                }

                tasksArray.splice(index, 1);

                console.log("Deleted task:", id);

                fileSystem.writeFile(
                    fileLocation,
                    JSON.stringify(tasksArray, null, 2),
                    (err) => {

                        if (err) {
                            console.log("Error while deleting task:", err);
                            return callback(err);
                        }

                        console.log("Task deleted successfully");
                        callback(null, true);
                    }
                );

            } catch (error) {
                console.log("Error while parsing task data:", error);
                callback(error);
            }
        });
    }

};
