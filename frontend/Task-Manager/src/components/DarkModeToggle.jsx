import React from 'react';
import { useTheme } from '../context/themeContext';
import { LuSun, LuMoon } from 'react-icons/lu';

const DarkModeToggle = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="flex items-center justify-center w-10 h-10 rounded-lg bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors duration-200"
      aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {isDarkMode ? (
        <LuSun className="w-5 h-5 text-yellow-500" />
      ) : (
        <LuMoon className="w-5 h-5 text-slate-600 dark:text-slate-300" />
      )}
    </button>
  );
};

export default DarkModeToggle;
