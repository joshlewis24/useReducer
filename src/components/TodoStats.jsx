import React from 'react';

const TodoStats = ({ stats }) => {
  const { total, completed, incomplete } = stats;
  
  return (
    <div className="mb-6 p-4 bg-gray-50 rounded-lg">
      <div className="flex justify-between text-sm text-gray-600">
        <span>Total: {total}</span>
        <span>Completed: {completed}</span>
        <span>Remaining: {incomplete}</span>
      </div>
    </div>
  );
};

export default TodoStats;