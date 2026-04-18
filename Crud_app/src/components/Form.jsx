import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const Form = ({ addItem, editItem, updateItem }) => {
  const [name, setName] = useState('');

  useEffect(() => {
    setName(editItem ? editItem.name : '');
  }, [editItem]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (editItem) {
      updateItem({ ...editItem, name });
    } else {
      addItem({ id: uuidv4(), name });
    }

    setName('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input
        type="text"
        placeholder="Add a new task..."
        className="flex-1 px-4 py-3 rounded-xl border shadow-inner bg-white/60 backdrop-blur placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-400"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button
        type="submit"
        className="bg-purple-700 text-white font-medium px-6 py-3 rounded-xl hover:bg-purple-800 transition-all"
      >
        {editItem ? 'Update' : 'Add'}
      </button>
    </form>
  );
};

export default Form;
