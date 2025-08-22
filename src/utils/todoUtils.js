import { FILTERS } from '../types/todoTypes.js';

// Filter todos based on current filter
export const filterTodos = (todos, filter) => {
  switch (filter) {
    case FILTERS.COMPLETED:
      return todos.filter(todo => todo.completed);
    case FILTERS.INCOMPLETE:
      return todos.filter(todo => !todo.completed);
    default:
      return todos;
  }
};

// Get todo statistics
export const getTodoStats = (todos) => {
  const total = todos.length;
  const completed = todos.filter(todo => todo.completed).length;
  const incomplete = total - completed;
  
  return { total, completed, incomplete };
};