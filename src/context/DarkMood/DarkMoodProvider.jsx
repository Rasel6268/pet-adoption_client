import React, { useEffect, useState } from 'react';
import { DarkMoodContex } from './DarkMoodContex';

const getInitialTheme = () => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) return savedTheme === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
};

const DarkMoodProvider = ({ children }) => {
    const [isDarkMode, setIsDarkMode]= useState(getInitialTheme)

    useEffect(()=>{
        if(isDarkMode){
            document.documentElement.classList.add("dark")
           localStorage.setItem("theme", "dark");
        }else{
            document.documentElement.classList.remove('dark')
            localStorage.setItem("theme", "light");
        }
    },[isDarkMode])
 const toggleThemeHandler = () => setIsDarkMode((prev) => !prev);
    
    return (
      <DarkMoodContex value= {{isDarkMode,toggleThemeHandler}}>
        {children}
      </DarkMoodContex>
    );
};

export default DarkMoodProvider;