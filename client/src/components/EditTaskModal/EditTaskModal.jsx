import "./EditTaskModal.css";

function EditTaskModal({isOpen, task, onClose, onSave}) {
    if(!isOpen) {
        return null;
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);

        onSave({
            ...task,
            title: formData.get("title"),
            description: formData.get("description"),
            dueDate: formData.get("dueDate")
        });
    };

    return(
        <div className="modal-overlay">
            <div className="modal">
                <h2>Edit Task</h2>

                <form onSubmit={handleSubmit}>

                    <label>Title</label>
                    <input name="title" defaultValue={task?.title || ""} />

                    <label>Description</label>
                    <textarea name="description" defaultValue={task?.description || ""}></textarea>

                    <label>Due Date</label>
                    <input type="date" name="dueDate" defaultValue={task?.dueDate || ""} />

                    <div className="modal-buttons">
                        <button type="button" onClick={onClose}>Cancel</button>
                        <button type="submit">Save</button>
                    </div>

                </form>
            </div>
        </div>
    );

}

export default EditTaskModal;
