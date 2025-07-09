import axios from 'axios';
import React from 'react';


const AxiosSecure = axios.create({
  baseURL: "http://localhost:5000",
});
const UseAxiosSecure = () => {
    return AxiosSecure
};

export default UseAxiosSecure;