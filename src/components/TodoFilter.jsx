import React from 'react';
import { Filter, X, Check } from 'lucide-react';
import { FILTERS } from '../types/todoTypes.js';

const TodoFilter = ({ currentFilter, onFilterChange }) => {
  const filterOptions = [
    { key: FILTERS.ALL, label: 'All', icon: Filter },
    { key: FILTERS.INCOMPLETE, label: 'Active', icon: X },
    { key: FILTERS.COMPLETED, label: 'Completed', icon: Check }
  ];

  return (
    <div className="mb-6">
      <div className="flex gap-2 justify-center">
        {filterOptions.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => onFilterChange(key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
              currentFilter === key
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TodoFilter;