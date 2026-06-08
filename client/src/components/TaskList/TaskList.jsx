import "./TaskList.css";
import TaskCard from "../TaskCard/TaskCard";

function TaskList({ tasks, filter, onToggle, onDelete, onEdit }) {
    const titles = {
        all: "Inbox",
        active: "Active Tasks",
        completed: "Completed Tasks",
    };

    if (tasks.length === 0) {
        return (
            <div className="task-list">
                <h2>{titles[filter] || "Inbox"}</h2>
                <p className="empty-state">No tasks to display.</p>
            </div>
        );
    }

    return (
        <div className="task-list">
            <h2>{titles[filter] || "Inbox"}</h2>

            {
                tasks.map(task => (
                    
                    <TaskCard key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit}/>
                    
                ))
            }
        </div>
    )
}

export default TaskList;
