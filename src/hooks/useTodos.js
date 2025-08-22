import { useReducer, useState } from 'react';
import { todoReducer, initialState } from '../reducers/todoReducer.js';
import { ACTIONS } from '../types/todoTypes.js';
import { filterTodos, getTodoStats } from '../utils/todoUtils.js';

export const useTodos = () => {
  const [state, dispatch] = useReducer(todoReducer, initialState);
  const [inputText, setInputText] = useState('');

  // Get filtered todos and stats
  const filteredTodos = filterTodos(state.todos, state.filter);
  const stats = getTodoStats(state.todos);

  // Action handlers
  const addTodo = () => {
    if (inputText.trim()) {
      dispatch({
        type: ACTIONS.ADD_TODO,
        payload: inputText.trim()
      });
      setInputText('');
    }
  };

  const toggleTodo = (id) => {
    dispatch({
      type: ACTIONS.TOGGLE_TODO,
      payload: id
    });
  };

  const deleteTodo = (id) => {
    dispatch({
      type: ACTIONS.DELETE_TODO,
      payload: id
    });
  };

  const setFilter = (filter) => {
    dispatch({
      type: ACTIONS.SET_FILTER,
      payload: filter
    });
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  return {
    // State
    todos: state.todos,
    filteredTodos,
    filter: state.filter,
    inputText,
    stats,
    // Actions
    addTodo,
    toggleTodo,
    deleteTodo,
    setFilter,
    setInputText,
    handleKeyPress
  };
};