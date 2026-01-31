import TodoForm from '../components/todos/TodoForm';
import TodoList from '../components/todos/TodoList';
import ThemeButton from '../components/theme/ThemeButton';
import styles from './TodoPage.module.scss';
import { useSelector } from 'react-redux';

function TodoPage () {
  const theme = useSelector(state => state.theme.theme);

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.themeWrapp}>
          <h1
            className={`${styles.title} ${
              theme === 'dark' ? styles.dark : styles.light
            }`}
          >
            TODO
          </h1>
          <ThemeButton />
        </div>

        <TodoForm />
        <TodoList />
        <div className={styles.footerCard}>Drag and drop to reorder list</div>
      </div>
    </div>
  );
}

export default TodoPage;
