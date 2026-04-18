import React, { useState, useEffect } from 'react';
import Form from './components/Form';
import List from './components/List';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  const [items, setItems] = useState(() => {
    const stored = localStorage.getItem('crudItems');
    return stored ? JSON.parse(stored) : [];
  });

  const [editItem, setEditItem] = useState(null);

  useEffect(() => {
    localStorage.setItem('crudItems', JSON.stringify(items));
  }, [items]);

  const addItem = (item) => {
    setItems([...items, item]);
    toast.success('Task added!');
  };

  const updateItem = (updatedItem) => {
    setItems(items.map((item) => item.id === updatedItem.id ? updatedItem : item));
    setEditItem(null);
    toast.info('Task updated');
  };

  const deleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
    toast.error('Task deleted');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center p-4">
      <div className="bg-white/20 backdrop-blur-xl shadow-xl rounded-3xl p-8 max-w-xl w-full border border-white/10">
        <h1 className="text-4xl font-bold text-white text-center mb-6 drop-shadow">🎯 To-Do Manager</h1>
        <Form addItem={addItem} editItem={editItem} updateItem={updateItem} />
        <List items={items} setEditItem={setEditItem} deleteItem={deleteItem} />
      </div>
      <ToastContainer position="bottom-right" autoClose={2500} theme="colored" />
    </div>
  );
};

export default App;
