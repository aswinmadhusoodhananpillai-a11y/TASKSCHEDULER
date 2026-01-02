import { useState, useEffect } from 'react';
import { 
    getAllTasks, 
    createTask, 
    deleteTask, 
    toggleTaskComplete 
} from './api/taskApi';
import './App.css';

function App() {
    // State
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch tasks on component mount
    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            setLoading(true);
            const data = await getAllTasks();
            setTasks(data);
            setError(null);
        } catch (err) {
            setError('Failed to fetch tasks. Is the server running?');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    // Add new task
    const handleAddTask = async (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        try {
            const newTask = await createTask({ title, description });
            setTasks([...tasks, newTask]);
            setTitle('');
            setDescription('');
        } catch (err) {
            setError('Failed to create task');
        }
    };

    // Delete task
    const handleDeleteTask = async (id) => {
        try {
            await deleteTask(id);
            setTasks(tasks.filter(task => task.id !== id));
        } catch (err) {
            setError('Failed to delete task');
        }
    };

    // Toggle task completion
    const handleToggleComplete = async (id) => {
        try {
            const updatedTask = await toggleTaskComplete(id);
            setTasks(tasks.map(task => 
                task.id === id ? updatedTask : task
            ));
        } catch (err) {
            setError('Failed to update task');
        }
    };

    return (
        <div className="app">
            <header>
                <h1>📋 Task Manager</h1>
                <p>Spring Boot + React Full-Stack App</p>
            </header>

            {error && <div className="error">{error}</div>}

            <form onSubmit={handleAddTask} className="task-form">
                <input
                    type="text"
                    placeholder="Task title..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />
                <input
                    type="text"
                    placeholder="Description (optional)"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
                <button type="submit">Add Task</button>
            </form>

            <div className="task-list">
                {loading ? (
                    <p>Loading tasks...</p>
                ) : tasks.length === 0 ? (
                    <p className="empty">No tasks yet. Add one above!</p>
                ) : (
                    tasks.map(task => (
                        <div 
                            key={task.id} 
                            className={`task-item ${task.completed ? 'completed' : ''}`}
                        >
                            <div className="task-content">
                                <input
                                    type="checkbox"
                                    checked={task.completed}
                                    onChange={() => handleToggleComplete(task.id)}
                                />
                                <div>
                                    <h3>{task.title}</h3>
                                    {task.description && <p>{task.description}</p>}
                                </div>
                            </div>
                            <button 
                                onClick={() => handleDeleteTask(task.id)}
                                className="delete-btn"
                            >
                                🗑️
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default App;