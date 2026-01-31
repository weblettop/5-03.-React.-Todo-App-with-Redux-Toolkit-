import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme } from '../../features/theme/themeSlice';
import { Moon, Sun } from 'lucide-react';
import styles from './ThemeButton.module.scss';

const ThemeButton = () => {
  const dispatch = useDispatch();
  const theme = useSelector(state => state.theme.theme);

  return (
    <button
      onClick={() => dispatch(toggleTheme())}
      className={styles.themeButton}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      <span className={styles.icon}>
        {theme === 'light' ? (
          <Moon size={24} color='white' />
        ) : (
          <Sun size={24} color='yellow' />
        )}
      </span>
    </button>
  );
};

export default ThemeButton;
