import React from 'react';
import ActionTache from './ActionTache';

export default function TaskRow({ task, index, onDelete, onToggleComplete }) {
  return (
    <tr className={`border-b border-gray-200 hover:bg-gray-50 transition-colors duration-150 ${task.completed ? 'bg-green-50' : ''}`}> 
      <td className="py-4 px-6 text-gray-700">{index + 1}</td>
      <td className="py-4 px-6">
        <div className={`${task.completed ? 'line-through text-gray-500' : 'text-gray-700'}`}>
          <h3 className="font-medium">{task.text}</h3>
          <p className="text-sm text-gray-600">{task.description}</p>
        </div>
      </td>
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
