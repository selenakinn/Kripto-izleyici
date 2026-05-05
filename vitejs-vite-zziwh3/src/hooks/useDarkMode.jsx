import { useLocalStorage } from './useLocalStorage.jsx';

export const useDarkMode = (initialValue) => {
  const [darkMode, setDarkMode] = useLocalStorage('geceModu', initialValue);

  return [darkMode, setDarkMode];
};
