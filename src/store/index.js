import { configureStore } from '@reduxjs/toolkit';
import todoReducer from '../features/todos/todosSlice';
import themeReducer from '../features/theme/themeSlice';

export const store = configureStore({
  reducer: {
    todos: todoReducer,
    theme: themeReducer,
  },
});

export default store;
