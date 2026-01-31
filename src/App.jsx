import { useSelector } from 'react-redux';
import './App.css';
import TodoPage from './pages/TodoPage';

function App () {
  const theme = useSelector(state => state.theme.theme);

  return (
    <div className={`App ${theme}`}>
      <div className='app'>
        <TodoPage />
      </div>
    </div>
  );
}

export default App;
