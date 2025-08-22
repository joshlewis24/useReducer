import React from 'react';
import TodoItem from './TodoItem.jsx';

const TodoList = ({ todos, onToggle, onDelete, totalTodos }) => {
  if (todos.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        {totalTodos === 0 ? (
          <div>
            <div className="text-4xl mb-2">📝</div>
            <p>No todos yet. Add one above!</p>
          </div>
        ) : (
          <div>
            <div className="text-4xl mb-2">🔍</div>
            <p>No todos match the current filter.</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default TodoList;