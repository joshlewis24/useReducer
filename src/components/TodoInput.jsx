import React from 'react';
import { Plus } from 'lucide-react';

const TodoInput = ({ value, onChange, onAdd, onKeyPress }) => {
  return (
    <div className="mb-6">
      <div className="flex gap-2">
        <input
          type="text"
          value={value}
          onChange={onChange}
          onKeyPress={onKeyPress}
          placeholder="Enter a new todo..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <button
          onClick={onAdd}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Todo
        </button>
      </div>
    </div>
  );
};

export default TodoInput;