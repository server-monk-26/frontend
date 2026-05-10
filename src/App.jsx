import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { selectTheme } from './app/uiSlice';
import AppRoutes from './routes/AppRoutes';

const App = () => {
  const theme = useSelector(selectTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return <AppRoutes />;
};

export default App;
