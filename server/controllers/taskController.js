const {readTasks,writeTasks} = require("../utils/fileHandler");

//get all tasks
const getTasks = (req, res) => {
    try {
        const tasks = readTasks();

        const sortedTasks = tasks.sort(
            (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );

        res.status(200).json(sortedTasks);
    } catch (error) {
        res.status(500).json({
            message : "Failed to fetch tasks",
        });
    }
};

// create a new task
const createTask = (req, res) => {
    try {
        const {title, description, dueDate} = req.body;

        if(!title || title.trim() === "") {
            return res.status(400).json({
                message : "Title is required",
            });
        }

        const tasks = readTasks();

        const newTask = {
            id: Date.now().toString(),
            title,
            description: description|| "",
            dueDate: dueDate || "",
            completed: false,
            createdAt: new Date().toISOString(),
        };

        tasks.push(newTask);
        writeTasks(tasks);

        res.status(201).json(newTask);
    } catch(error) {
        console.error(error);

        res.status(500).json({
            message : "Failed to create task",
            error: error.message,
        });
    }
};

//update a task
const updateTask = (req, res) => {
    try {
        const {id} = req.params;
        const {title, description, dueDate} = req.body;

        const tasks = readTasks();

        const taskIndex = tasks.findIndex(
            (task) => task.id === id
        );

        if(taskIndex === -1){
            return res.status(404).json({
                message: "Task not found",
            });
        }

        tasks[taskIndex] = {
            ...tasks[taskIndex],
            title,
            description,
            dueDate,
        };

        writeTasks(tasks);

        res.status(200).json(tasks[taskIndex]);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to update task",
            error: error.message
        });
    }
};

//toggle task status
const toggleTaskStatus = (req, res) => {
    try {
        const {id} = req.params;
        const tasks = readTasks();

        const task = tasks.find(
            (task) => task.id === id
        );

        if(!task) {
            return res.status(404).json({
                message: "Task not found",
            });
        }

        task.completed = !task.completed;

        writeTasks(tasks);

        res.status(200).json(task);
    } catch (error) {
        res.status(500).json({
            message: "Failed to toggle task",
        });
    }
};

//delete a task
const deleteTask = (req, res) => {
    try {
        const {id} = req.params;

        const tasks = readTasks();

        const filteredTasks = tasks.filter(
            (task) => task.id !== id
        );

        writeTasks(filteredTasks);

        res.status(200).json({
            message: "Task deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to delete task",
        });
    }
};

module.exports = {
    getTasks,
    createTask,
    updateTask,
    deleteTask,
    toggleTaskStatus
};