import "./SideBar.css";
import { FaInbox, FaPlus, FaSearch, FaCheckCircle } from "react-icons/fa";
import { MdOutlinePendingActions } from "react-icons/md";

function Sidebar({ filter, setFilter, activeCount, completedCount, onAddTaskClick, onSearchClick }) {
    const navItems = [
        { id: "all", label: "Inbox", icon: <FaInbox />, count: activeCount + completedCount },
        { id: "active", label: "Active", icon: <MdOutlinePendingActions />, count: activeCount },
        { id: "completed", label: "Completed", icon: <FaCheckCircle />, count: completedCount },
    ];

    return (
        <aside className="sidebar">

            <div className="sidebar-section">
                <p className="sidebar-label">Personal Task Manager</p>

                <button className="add-task-btn" onClick={onAddTaskClick}>
                <FaPlus />
                Add Task
            </button>
            </div>

            <nav className="menu">
                <button className="menu-item ghost-item" type="button" onClick={onSearchClick}>
                    <FaSearch />
                    <span>Search</span>
                </button>

                {navItems.map((item) => (
                    <button
                        key={item.id}
                        className={`menu-item ${filter === item.id ? "active" : ""}`}
                        type="button"
                        onClick={() => setFilter(item.id)}
                    >
                        {item.icon}
                        <span>{item.label}</span>
                        <strong>{item.count}</strong>
                    </button>
                ))}
            </nav>

        </aside>
    );
}

export default Sidebar;
