import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useTodo } from './context/useTodo';

export default function InputTache() {
  const { addTask } = useTodo();
  const [newTask, setNewTask] = useState('');

  const handleButtonClick = (e) => {
    e.preventDefault();
    addTask(newTask);
    setNewTask('');
  };

  return (
    <div className="flex gap-3 justify-center items-center">
      <input
        type="text"
        placeholder="Enter a task here"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleButtonClick(e)}
        className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-64"
      />
      <button
        onClick={handleButtonClick}
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-medium transition-colors duration-200 flex items-center gap-2"
      >
        <Plus size={16} />
        SAVE
      </button>
    </div>
  );
}
