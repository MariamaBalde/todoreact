import React from 'react';
import { Trash2, Check } from 'lucide-react';

export default function ActionTache({ task, onDelete, onToggleComplete }) {
  return (
  <div className="flex gap-2">
      <button
        onClick={() => onDelete(task.id)}
        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md font-medium transition-colors duration-200 flex items-center gap-2 text-sm"
      >
        <Trash2 size={14} />
        Supprimer
      </button>
      <button
        onClick={() => onToggleComplete(task.id)}
        className={`px-4 py-2 rounded-md font-medium transition-colors duration-200 flex items-center gap-2 text-sm ${
          task.completed
            ? 'bg-gray-500 hover:bg-gray-600 text-white'
            : 'bg-green-500 hover:bg-green-600 text-white'
        }`}
      >
        <Check size={14} />
        Terminer
      </button>
    </div>  )
}
