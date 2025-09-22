import React, { useEffect, useState } from 'react';
import { TodoContext } from './TodoContext';


export function TodoProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  const getToken = () => {
    return localStorage.getItem('token') || '';
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:3000/taches', {
        headers: {
          'Authorization': `Bearer ${getToken()}`,
          'Content-Type': 'application/json'
        }
      });
      if (!response.ok) throw new Error('Erreur lors du chargement des tâches');
      const data = await response.json();
      // Transformer les données pour correspondre à la structure attendue
      const formattedTasks = data.map(task => ({
        id: task.id,
        text: task.titre,
        description: task.description,
        completed: task.statut === 'TERMINEE'
      }));
      setTasks(formattedTasks);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
    setLoading(false);
  };

  const addTask = async (taskData) => {
    try {
      if (!taskData.titre || !taskData.description) {
        throw new Error('Le titre et la description sont requis');
      }

      const requestData = {
        titre: taskData.titre,
        description: taskData.description,
        statut: taskData.statut || 'A_FAIRE'
      };

      console.log('Données envoyées au serveur:', requestData);

      const res = await fetch('http://localhost:3000/taches', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getToken()}`
        },
        body: JSON.stringify(requestData)
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.errors?.[0]?.message || 'Erreur lors de l\'ajout de la tâche');
      }

      const newTask = await res.json();
      setTasks(prevTasks => [...prevTasks, {
        id: newTask.id,
        text: newTask.titre,
        description: newTask.description,
        completed: newTask.statut === 'TERMINEE'
      }]);
    } catch (err) {
      console.error('Erreur lors de l\'ajout de la tâche:', err);
      throw err;
    }
  };

  const deleteTask = async (id) => {
    try {
      const res = await fetch(`http://localhost:3000/taches/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${getToken()}`
        }
      });
      if (!res.ok) throw new Error('Erreur lors de la suppression');
      setTasks(tasks.filter(task => task.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const toggleComplete = async (id) => {
    const task = tasks.find(t => t.id === id);
    try {
      const res = await fetch(`http://localhost:3000/taches/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getToken()}`
        },
        body: JSON.stringify({ 
          titre: task.titre,
          description: task.description,
          statut: task.statut === 'A_FAIRE' ? 'TERMINEE' : 'A_FAIRE'
        })
      });
      if (!res.ok) throw new Error('Erreur lors de la modification');
      const updatedTask = await res.json();
      setTasks(tasks.map(t => t.id === id ? updatedTask : t));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <TodoContext.Provider value={{ tasks, loading, addTask, deleteTask, toggleComplete }}>
      {children}
    </TodoContext.Provider>
  );
}

