import React from 'react';
import ActionTache from './ActionTache';

export default function TaskRow({ task, index, onDelete, onToggleComplete }) {
  return (
    <tr className={`border-b border-gray-200 hover:bg-gray-50 transition-colors duration-150 ${task.completed ? 'bg-green-50' : ''}`}> 
      <td className="py-4 px-6 text-gray-700">{index + 1}</td>
      <td className={`py-4 px-6 ${task.completed ? 'line-through text-gray-500' : 'text-gray-700'}`}>{task.text}</td>
      <td className="py-4 px-6">
        <ActionTache 
          task={task}
          onDelete={onDelete}
          onToggleComplete={onToggleComplete}
        />
      </td>
    </tr>
  );
}
