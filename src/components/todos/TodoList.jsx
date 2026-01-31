import { clearCompleted } from '../../features/todos/todosSlice';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import TodoItem from './TodoItem';
import styles from './TodoList.module.scss';
import { useState } from 'react';

function TodoList () {
  const [filter, setFilter] = useState('all');
  const todos = useSelector(state => state.todos.list);
  const activeCount = todos.filter(t => !t.isDone).length;
  const dispatch = useDispatch();

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.isDone;
    if (filter === 'completed') return todo.isDone;
    return true;
  });

  const getFilterClass = filterName => {
    return filter === filterName
      ? `${styles.filter} ${styles.active}`
      : styles.filter;
  };

  return (
    <>
      <ul className={styles.list}>
        {filteredTodos.map(todo => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>

      <div className={styles.footer}>
        <span>{activeCount} items left</span>

        <div className={styles.filters}>
          <button
            className={getFilterClass('all')}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button
            className={getFilterClass('active')}
            onClick={() => setFilter('active')}
          >
            Active
          </button>
          <button
            className={getFilterClass('completed')}
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
        </div>

        <button
          className={styles.clearButton}
          onClick={() => dispatch(clearCompleted())}
        >
          Clear Completed
        </button>
      </div>
    </>
  );
}

export default TodoList;
