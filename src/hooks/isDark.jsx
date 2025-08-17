import { useContext } from "react";
import { DarkMoodContex } from "../context/DarkMood/DarkMoodContex";

export const isDark = () =>{
    return useContext(DarkMoodContex)
}