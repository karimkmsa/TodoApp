import { useEffect, useState } from 'react';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';

const columns = [
  { key: 'todo', label: 'To Do' },
  { key: 'inprogress', label: 'In Progress' },
  { key: 'done', label: 'Done' },
];

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    api.get('/tasks').then((res) => setTasks(res.data));
  }, []);

  const save = async (data) => {
    if (editing) {
      const res = await api.put(`/tasks/${editing._id}`, data);
      setTasks(tasks.map((t) => (t._id === editing._id ? res.data : t)));
    } else {
      const res = await api.post('/tasks', data);
      setTasks([res.data, ...tasks]);
    }
    closeForm();
  };

  const move = async (task, status) => {
    const res = await api.put(`/tasks/${task._id}`, { status });
    setTasks(tasks.map((t) => (t._id === task._id ? res.data : t)));
  };

  const remove = async (id) => {
    if (!confirm('Delete this task?')) return;
    await api.delete(`/tasks/${id}`);
    setTasks(tasks.filter((t) => t._id !== id));
  };

  const openEdit = (task) => {
    setEditing(task);
    setShowForm(true);
  };

  const closeForm = () => {
    setEditing(null);
    setShowForm(false);
  };

  const visible = filter === 'all' ? tasks : tasks.filter((t) => t.priority === filter);

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Hi, {user.name}</h1>
        <button onClick={logout} className="text-red-600">Logout</button>
      </header>

      <main className="p-6">
        <div className="flex flex-wrap gap-3 justify-between mb-6">
          <select
            className="border rounded px-3 py-2 bg-white"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All priorities</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            + New Task
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {columns.map((col) => {
            const items = visible.filter((t) => t.status === col.key);
            return (
              <div key={col.key} className="bg-gray-200 rounded-xl p-3 space-y-3">
                <h2 className="font-bold">
                  {col.label} <span className="text-gray-500">({items.length})</span>
                </h2>
                {items.map((t) => (
                  <TaskCard key={t._id} task={t} onMove={move} onDelete={remove} onEdit={openEdit} />
                ))}
              </div>
            );
          })}
        </div>
      </main>

      {showForm && <TaskForm task={editing} onSave={save} onClose={closeForm} />}
    </div>
  );
}