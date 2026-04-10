
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Dashboard({ setToken }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newTask, setNewTask] = useState({ title: '', description: '' });
  const [filter, setFilter] = useState('all'); // all, active, completed
  const navigate = useNavigate();
  
  // Safely parse user from localStorage
  let user = {};
  try {
    user = JSON.parse(localStorage.getItem('user') || '{}');
  } catch (e) {
    localStorage.removeItem('user');
  }
  
  const token = localStorage.getItem('token');

  // Fetch tasks on component load
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/tasks', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTasks(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching tasks:', error);
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    navigate('/login');
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTask.title.trim()) return;

    try {
      const response = await axios.post(
        'http://localhost:5000/api/tasks',
        newTask,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTasks([response.data, ...tasks]);
      setNewTask({ title: '', description: '' });
    } catch (error) {
      console.error('Error adding task:', error);
    }
  };

  const handleToggleComplete = async (taskId, currentStatus) => {
    try {
      const response = await axios.put(
        `http://localhost:5000/api/tasks/${taskId}`,
        { completed: !currentStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTasks(tasks.map(task => task._id === taskId ? response.data : task));
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/tasks/${taskId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTasks(tasks.filter(task => task._id !== taskId));
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const getFilteredTasks = () => {
    if (filter === 'active') return tasks.filter(task => !task.completed);
    if (filter === 'completed') return tasks.filter(task => task.completed);
    return tasks;
  };

  const filteredTasks = getFilteredTasks();

  if (loading) return <div style={{ padding: '20px' }}>Loading...</div>;

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>Welcome, {user.name}!</h1>
        <button onClick={handleLogout} style={{ padding: '10px 20px', cursor: 'pointer' }}>
          Logout
        </button>
      </div>

      {/* Add Task Form */}
      <form onSubmit={handleAddTask} style={{ marginBottom: '30px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
        <h3>Add New Task</h3>
        <input
          type="text"
          placeholder="Task title"
          value={newTask.title}
          onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
          required
          style={{ width: '100%', padding: '10px', marginBottom: '10px', fontSize: '16px' }}
        />
        <input
          type="text"
          placeholder="Description (optional)"
          value={newTask.description}
          onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
          style={{ width: '100%', padding: '10px', marginBottom: '10px', fontSize: '16px' }}
        />
        <button type="submit" style={{ padding: '10px 20px', cursor: 'pointer', fontSize: '16px' }}>
          Add Task
        </button>
      </form>
      
      {/* Filter Buttons */}
      <div style={{ marginBottom: '20px' }}>
        <button 
          onClick={() => setFilter('all')} 
          style={{ 
            padding: '8px 16px', 
            marginRight: '10px', 
            cursor: 'pointer',
            backgroundColor: filter === 'all' ? '#007bff' : '#fff',
            color: filter === 'all' ? '#fff' : '#000',
            border: '1px solid #007bff'
          }}
        >
          All ({tasks.length})
        </button>
        <button 
          onClick={() => setFilter('active')} 
          style={{ 
            padding: '8px 16px', 
            marginRight: '10px', 
            cursor: 'pointer',
            backgroundColor: filter === 'active' ? '#28a745' : '#fff',
            color: filter === 'active' ? '#fff' : '#000',
            border: '1px solid #28a745'
          }}
        >
          Active ({tasks.filter(t => !t.completed).length})
        </button>
        <button 
          onClick={() => setFilter('completed')} 
          style={{ 
            padding: '8px 16px', 
            cursor: 'pointer',
            backgroundColor: filter === 'completed' ? '#6c757d' : '#fff',
            color: filter === 'completed' ? '#fff' : '#000',
            border: '1px solid #6c757d'
          }}
        >
          Completed ({tasks.filter(t => t.completed).length})
        </button>
      </div>

      {/* Task List */}
      <div>
        {filteredTasks.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#666' }}>No tasks yet. Add one above!</p>
        ) : (
          filteredTasks.map(task => (
            <div 
              key={task._id} 
              style={{ 
                padding: '15px', 
                marginBottom: '10px', 
                border: '1px solid #ddd', 
                borderRadius: '8px',
                backgroundColor: task.completed ? '#f0f0f0' : '#fff'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ 
                    margin: '0 0 5px 0', 
                    textDecoration: task.completed ? 'line-through' : 'none',
                    color: task.completed ? '#999' : '#000'
                  }}>
                    {task.title}
                  </h3>
                  {task.description && (
                    <p style={{ margin: '5px 0', color: '#666' }}>{task.description}</p>
                  )}
                  <small style={{ color: '#999' }}>
                    {new Date(task.createdAt).toLocaleDateString()}
                  </small>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    onClick={() => handleToggleComplete(task._id, task.completed)}
                    style={{
                      padding: '8px 12px',
                      cursor: 'pointer',
                      backgroundColor: task.completed ? '#ffc107' : '#28a745',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '4px'
                    }}
                  >
                    {task.completed ? 'Undo' : 'Complete'}
                  </button>
                  <button
                    onClick={() => handleDeleteTask(task._id)}
                    style={{
                      padding: '8px 12px',
                      cursor: 'pointer',
                      backgroundColor: '#dc3545',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '4px'
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;