import { useRef, useState, useEffect } from 'react'
import TaskForm from "./components/TaskForm/TaskForm";
import TaskList from "./components/TaskList/TaskList";
import { toggleTask } from "./services/taskService"
import DeleteConfirmModal from './components/DeleteConfirmModal/DeleteConfirmModal';
import EditTaskModal from './components/EditTaskModal/EditTaskModal';
import FilterBar from "./components/FilterBar/FilterBar";
import SearchBar from './components/SearchBar/SearchBar';
import Sidebar from "./components/SideBar/SideBar";
import {
  getTasks,
  createTask,
  deleteTask,
  updateTask
} from "./services/taskService";

function App() {
  const [tasks, setTasks] = useState([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [showTaskForm, setShowTaskForm] = useState(false);
  const searchInputRef = useRef(null);

  const fetchTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    let ignore = false;

    getTasks()
      .then((data) => {
        if (!ignore) {
          setTasks(data);
        }
      })
      .catch((error) => console.log(error));

    return () => {
      ignore = true;
    };
  }, []);

  const handleCreateTask = async (taskData) => {
    await createTask(taskData);

    fetchTasks();
    setShowTaskForm(false);
  };

  const handleToggleTask = async (id) => {
    try {
      await toggleTask(id);
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const handleDeleteClick = (id) => {
    setSelectedTaskId(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    await deleteTask(selectedTaskId);

    fetchTasks();

    setShowDeleteModal(false);
    setSelectedTaskId(null);
  }

  const handleEditClick = (task) => {
    setSelectedTask(task);
    setShowEditModal(true);
  }

  const handleUpdateTask = async (updatedTask) => {
    try {
      await updateTask(updatedTask.id, {
        title: updatedTask.title,
        description: updatedTask.description,
        dueDate: updatedTask.dueDate
      });

      fetchTasks();

      setShowEditModal(false);
      setSelectedTask(null);
    } catch (error) {
      console.log(error);
    }
  };

  const activeCount = tasks.filter(task => !task.completed).length;
  const completedCount = tasks.filter(task => task.completed).length;

  const filteredTasks = tasks.filter((task) => {
    const searchValue = searchTerm.trim().toLowerCase();
    const taskContent = [
      task.title,
      task.description,
      task.dueDate
    ].join(" ").toLowerCase();
    const matchesSearch = taskContent.includes(searchValue);

    if(filter === "active") {
      return !task.completed && matchesSearch;
    }

    if(filter === "completed") {
      return task.completed && matchesSearch;
    }

    return matchesSearch;
  });

  return (
    <div className="app-shell">
      <Sidebar
        filter={filter}
        setFilter={setFilter}
        activeCount={activeCount}
        completedCount={completedCount}
        onAddTaskClick={() => setShowTaskForm(true)}
        onSearchClick={() => searchInputRef.current?.focus()}
      />

      <main className="main-panel">
        <section className="workspace-header">
          {/* <div>
            <p className="section-kicker">Daily Task</p>
            <h1>Inbox</h1>
          </div> */}

          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} inputRef={searchInputRef} />
          <FilterBar filter={filter} setFilter={setFilter}/>
        </section>

        {showTaskForm && (
          <TaskForm
            onAddTask={handleCreateTask}
            onCancel={() => setShowTaskForm(false)}
          />
        )}

        <TaskList
          tasks={filteredTasks}
          filter={filter}
          onToggle={handleToggleTask}
          onDelete={handleDeleteClick}
          onEdit={handleEditClick}
        />
      </main>

      <DeleteConfirmModal isOpen={showDeleteModal} onClose={() => setShowDeleteModal(false)} onConfirm={confirmDelete} />
      <EditTaskModal isOpen={showEditModal} task={selectedTask} onClose={() => setShowEditModal(false)} onSave={handleUpdateTask} />
    </div>
  );
}

export default App;
