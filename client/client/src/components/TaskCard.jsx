const colors = {
  low: 'bg-green-100 text-green-700',
  medium: 'bg-yellow-100 text-yellow-700',
  high: 'bg-red-100 text-red-700',
};

const next = { todo: 'inprogress', inprogress: 'done' };
const prev = { inprogress: 'todo', done: 'inprogress' };

export default function TaskCard({ task, onMove, onDelete, onEdit }) {
  return (
    <div className="bg-white rounded-lg shadow p-3 space-y-2">
      <div className="flex justify-between items-start gap-2">
        <h3 className="font-semibold">{task.title}</h3>
        <span className={`text-xs px-2 py-0.5 rounded ${colors[task.priority]}`}>
          {task.priority}
        </span>
      </div>

      {task.description && <p className="text-sm text-gray-600">{task.description}</p>}

      {task.dueDate && (
        <p className="text-xs text-gray-500">
          Due: {new Date(task.dueDate).toLocaleDateString()}
        </p>
      )}

      <div className="flex justify-between text-sm pt-1">
        <div className="space-x-2">
          {prev[task.status] && (
            <button onClick={() => onMove(task, prev[task.status])} className="text-blue-600">←</button>
          )}
          {next[task.status] && (
            <button onClick={() => onMove(task, next[task.status])} className="text-blue-600">→</button>
          )}
        </div>
        <div className="space-x-3">
          <button onClick={() => onEdit(task)} className="text-gray-600">Edit</button>
          <button onClick={() => onDelete(task._id)} className="text-red-600">Delete</button>
        </div>
      </div>
    </div>
  );
}