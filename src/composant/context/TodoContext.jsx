import React, { createContext, useEffect, useState } from 'react';

export const TodoContext = createContext();
export function TodoProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  // Charger les tâches depuis l'API
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    setLoading(true);
    const res = await fetch('http://localhost:3000/tasks');
    const data = await res.json();
    setTasks(data);
    setLoading(false);
  };

  const addTask = async (text) => {
    if (!text.trim()) return;
    const res = await fetch('http://localhost:3000/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, completed: false })
    });
    const newTask = await res.json();
    setTasks([...tasks, newTask]);
  };

  const deleteTask = async (id) => {
    await fetch(`http://localhost:3000/tasks/${id}`, { method: 'DELETE' });
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleComplete = async (id) => {
    const task = tasks.find(t => t.id === id);
    const res = await fetch(`http://localhost:3000/tasks/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: !task.completed })
    });
    const updatedTask = await res.json();
    setTasks(tasks.map(t => t.id === id ? updatedTask : t));
  };

  return (
    <TodoContext.Provider value={{ tasks, loading, addTask, deleteTask, toggleComplete }}>
      {children}
    </TodoContext.Provider>
  );
}

// Déplacé dans useTodo.js
