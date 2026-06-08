const express = require("express");
const router = express.Router();

const {
    getTasks,
    createTask,
    updateTask,
    deleteTask,
    toggleTaskStatus
} = require("../controllers/taskController");

router.get("/", getTasks);
router.post("/", createTask);
router.put("/:id", updateTask);
router.patch("/:id/toggle", toggleTaskStatus);
router.delete("/:id", deleteTask);

module.exports = router;