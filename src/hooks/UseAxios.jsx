import axios from 'axios';
import React from 'react';

const axiosInstance = axios.create({
  baseURL: "http://localhost:5000"
});
// "https://b11a12-server-side-rasel6268.vercel.app"

const UseAxios = () => {
    return axiosInstance
};

export default UseAxios;