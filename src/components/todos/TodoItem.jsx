import { useDispatch } from 'react-redux';
import styles from './TodoItem.module.scss';
import { toggleTodo, removeTodo } from '../../features/todos/todosSlice';
import { useState } from 'react';

function TodoItem ({ todo }) {
  const dispatch = useDispatch();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <li
      className={styles.item}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={styles.rowContainer}
        onClick={() => dispatch(toggleTodo(todo.id))}
      >
        <div
          className={`${styles.checkbox} ${todo.isDone ? styles.checked : ''}`}
        >
          {todo.isDone && (
            <svg
              xmlns='http://www.w3.org/2000/svg'
              width='11'
              height='9'
              className={styles.checkIcon}
            >
              <path
                fill='none'
                stroke='#FFF'
                strokeWidth='2'
                d='M1 4.304L3.696 7l6-6'
              />
            </svg>
          )}
        </div>

        <span className={`${styles.text} ${todo.isDone ? styles.done : ''}`}>
          {todo.body}
        </span>
      </div>

      <button
        className={`${styles.deleteButton} ${isHovered ? styles.visible : ''}`}
        onClick={() => dispatch(removeTodo(todo.id))}
      >
        ✕
      </button>
    </li>
  );
}

export default TodoItem;
