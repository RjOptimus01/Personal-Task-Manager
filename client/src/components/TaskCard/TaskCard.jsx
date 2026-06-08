import "./TaskCard.css";

function TaskCard({ task, onToggle, onDelete, onEdit }) {
    const isOverdue =
        task.dueDate &&
        new Date(task.dueDate) < new Date() &&
        !task.completed;
    return (
        <div className={`task-card ${task.completed ? "completed" : ""} ${isOverdue ? "overdue" : ""}`}>
            <button
                className="task-toggle"
                type="button"
                aria-label={task.completed ? "Mark task as active" : "Mark task as completed"}
                onClick={() => onToggle(task.id)}
            >
                <span />
            </button>

            <div className="task-content">
                <h3 className={task.completed ? "completed-title" : ""}>{task.title}</h3>

                {task.description && (
                    <p className={task.completed ? "completed-text" : ""}>{task.description}</p>
                )}

                {task.dueDate && (
                    <small>
                        Due: {task.dueDate}
                    </small>
                )}
            </div>

            <div className="task-actions">
                <button className="edit-btn" onClick={() => onEdit(task)}>Edit</button>
                <button className="delete-btn" onClick={() => onDelete(task.id)}>Delete</button>
            </div>
        </div>
    );
}

export default TaskCard;
