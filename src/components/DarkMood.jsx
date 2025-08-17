import React from "react";
import { FiSun, FiMoon } from 'react-icons/fi';
import { isDark } from "../hooks/isDark";

const DarkMood = () => {
    const {isDarkMode,toggleThemeHandler} = isDark()
  return (
    <button
      onClick={toggleThemeHandler}
      className={`relative inline-flex h-6 w-12 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${
        isDarkMode ? "bg-gray-800" : "bg-gray-200"
      }`}
      aria-label={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
    >
      <span
        className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition-transform items-center justify-center ${
          isDarkMode ? "translate-x-6" : "translate-x-1"
        }`}
      >
        {isDarkMode ? (
          <FiMoon className="h-3 w-3 text-gray-800" />
        ) : (
          <FiSun className="h-3 w-3 text-yellow-500" />
        )}
      </span>
    </button>
  );
};

export default DarkMood;
