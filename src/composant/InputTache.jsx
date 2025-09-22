import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useTodo } from './context/useTodo';

export default function InputTache() {
  const { addTask } = useTodo();
  const [titre, setTitre] = useState('');
  const [description, setDescription] = useState('');
  const [statut, setStatut] = useState('A_FAIRE');
  const [error, setError] = useState('');

  const handleButtonClick = async (e) => {
    e.preventDefault();
    setError('');

    const trimmedTitle = titre.trim();
    const trimmedDescription = description.trim();
    
    if (!trimmedTitle || !trimmedDescription) {
      setError('Le titre et la description sont requis');
      return;
    }

    if (trimmedDescription.length < 5) {
      setError('La description doit avoir au moins 5 caractères');
      return;
    }

    try {
      const newTask = {
        titre: trimmedTitle,
        description: trimmedDescription,
        statut: statut
      };

      console.log('Sending task:', newTask); // Debug log
      
      await addTask(newTask);
      setTitre('');
      setDescription('');
    } catch (err) {
      console.error('Error adding task:', err); // Debug log
      setError(err.message);
    }
  };

  return (
    <div className="flex flex-col gap-3 items-center">
      <form className="flex gap-3 justify-center items-center" onSubmit={handleButtonClick}>
        <input
          type="text"
          placeholder="Titre de la tâche"
          value={titre}
          onChange={(e) => setTitre(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-48"
          required
          minLength={1}
        />
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-48"
          required
          minLength={5}
        />
        <select
          value={statut}
          onChange={e => setStatut(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="A_FAIRE">À faire</option>
          <option value="EN_COURS">En cours</option>
          <option value="TERMINEE">Terminée</option>
        </select>
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-medium transition-colors duration-200 flex items-center gap-2"
        >
          <Plus size={16} />
          SAVE
        </button>
      </form>
      {error && (
        <div className="text-red-500 text-sm mt-2">
          {error}
        </div>
      )}
    </div>
  );
}
