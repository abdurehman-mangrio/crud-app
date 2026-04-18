import React from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const List = ({ items, setEditItem, deleteItem }) => {
  if (items.length === 0) {
    return (
      <div className="text-center text-white/80 mt-4">
        <img src="https://illustrations.popsy.co/white/task-done.svg" alt="Empty" className="mx-auto w-40 mb-4" />
        <p>No tasks yet. Start by adding one!</p>
      </div>
    );
  }

  return (
    <ul className="space-y-3 max-h-64 overflow-y-auto pr-1">
      <AnimatePresence>
        {items.map((item) => (
          <motion.li
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="flex justify-between items-center bg-white/70 backdrop-blur rounded-xl px-4 py-3 shadow-md"
          >
            <span className="text-gray-800 font-medium">{item.name}</span>
            <div className="flex gap-2">
              <button
                onClick={() => setEditItem(item)}
                className="text-purple-700 hover:text-purple-900"
              >
                <Pencil size={18} />
              </button>
              <button
                onClick={() => deleteItem(item.id)}
                className="text-red-500 hover:text-red-700"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
};

export default List;
