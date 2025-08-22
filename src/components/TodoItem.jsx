import React from 'react';
import { Trash2, Check } from 'lucide-react';

const TodoItem = ({ todo, onToggle, onDelete }) => {
  return (
    <div
      className={`flex items-center gap-3 p-4 rounded-lg border transition-all hover:shadow-md ${
        todo.completed
          ? 'bg-green-50 border-green-200'
          : 'bg-white border-gray-200 hover:border-gray-300'
      }`}
    >
      {/* Toggle Button */}
      <button
        onClick={() => onToggle(todo.id)}
        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
          todo.completed
            ? 'bg-green-500 border-green-500 text-white'
            : 'border-gray-300 hover:border-green-400'
        }`}
      >
        {todo.completed && <Check className="w-4 h-4" />}
      </button>

      {/* Todo Text */}
      <span
        onClick={() => onToggle(todo.id)}
        className={`flex-1 cursor-pointer select-none transition-all ${
          todo.completed
            ? 'text-green-700 line-through opacity-75'
            : 'text-gray-800 hover:text-gray-900'
        }`}
      >
        {todo.text}
      </span>

      {/* Delete Button */}
      <button
        onClick={() => onDelete(todo.id)}
        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
        title="Delete todo"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );
};

export default TodoItem; 