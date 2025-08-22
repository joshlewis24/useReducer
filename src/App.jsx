import React from 'react';
import { useTodos } from './hooks/useTodos.js';
import TodoInput from './components/TodoInput.jsx';
import TodoStats from './components/TodoStats.jsx';
import TodoFilter from './components/TodoFilter.jsx';
import TodoList from './components/TodoList.jsx';
import TodoFooter from './components/TodoFooter.jsx';

const App = () => {
  const {
    filteredTodos,
    filter,
    inputText,
    stats,
    addTodo,
    toggleTodo,
    deleteTodo,
    setFilter,
    setInputText,
    handleKeyPress
  } = useTodos();

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Todo List</h1>
        <p className="text-gray-600">Manage your tasks with useReducer</p>
      </div>

      {/* Add Todo Section */}
      <TodoInput
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        onAdd={addTodo}
        onKeyPress={handleKeyPress}
      />

      {/* Stats */}
      <TodoStats stats={stats} />

      {/* Filter Buttons */}
      <TodoFilter
        currentFilter={filter}
        onFilterChange={setFilter}
      />

      {/* Todo List */}
      <TodoList
        todos={filteredTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        totalTodos={stats.total}
      />

      {/* Footer */}
      <TodoFooter stats={stats} />
    </div>
  );
};

export default App;
