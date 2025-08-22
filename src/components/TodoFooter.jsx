import React from 'react';

const TodoFooter = ({ stats }) => {
  const { total, incomplete } = stats;
  
  if (total === 0) return null;

  return (
    <div className="mt-6 text-center text-sm text-gray-500">
      {incomplete > 0 ? (
        <p>You have {incomplete} task{incomplete !== 1 ? 's' : ''} remaining</p>
      ) : (
        <p className="text-green-600 font-medium">🎉 All tasks completed!</p>
      )}
    </div>
  );
};

export default TodoFooter;