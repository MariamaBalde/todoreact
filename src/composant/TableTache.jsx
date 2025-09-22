import { useTodo } from './context/useTodo';
import TaskRow from './TaskRow';

export default function TableTache() {
  const { tasks, deleteTask, toggleComplete } = useTodo();
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th className="text-left py-4 px-6 font-medium text-gray-700 w-20">No.</th>
            <th className="text-left py-4 px-6 font-medium text-gray-700">Todo item</th>
            <th className="text-left py-4 px-6 font-medium text-gray-700 w-48">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.length === 0 ? (
            <tr>
              <td colSpan="3" className="text-center py-12 text-gray-500">
                <p className="text-lg">No tasks yet. Add your first task above!</p>
              </td>
            </tr>
          ) : (
            tasks.map((task, index) => (
              <TaskRow
                key={task.id}
                task={task}
                index={index}
                onDelete={deleteTask}
                onToggleComplete={toggleComplete}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
