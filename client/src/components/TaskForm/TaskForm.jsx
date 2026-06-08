import "./TaskForm.css";
import { useState } from 'react';

function TaskForm({ onAddTask, onCancel }) {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [dueDate, setDueDate] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim()) {
            return;
        }

        onAddTask({
            title,
            description,
            dueDate
        });

        setTitle("");
        setDescription("");
        setDueDate("");
    }

    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <div className="task-form-header">
                <div>
                    <p>New task</p>
                    <h2>Add to Inbox</h2>
                </div>

                {onCancel && (
                    <button className="cancel-form-btn" type="button" onClick={onCancel}>
                        Close
                    </button>
                )}
            </div>

            <input type="text" placeholder="Task Title" value={title} onChange={(e) => setTitle(e.target.value)} />

            <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />

            <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />

            <button type="submit">Add Task</button>
        </form>
    );
}

export default TaskForm;
