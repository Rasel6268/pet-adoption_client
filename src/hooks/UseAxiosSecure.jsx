import axios from 'axios';
import React from 'react';


const AxiosSecure = axios.create({
  baseURL: "https://b11a12-server-side-rasel6268.vercel.app",
  // baseURL: "http://localhost:5000",
  
  withCredentials: true,
 
});

const UseAxiosSecure = () => {
    return AxiosSecure
};

export default UseAxiosSecure;