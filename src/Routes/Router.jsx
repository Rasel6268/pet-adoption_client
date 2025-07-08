import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import LoginPage from "../pages/auth/Login";
import RegisterPage from "../pages/auth/Register";

export const router = createBrowserRouter([{
    path:"/",
    element:<MainLayout></MainLayout>,
    children:[
        {
            index:true,
            element: <Home></Home>
        },
        {
            path:'/login',
            element: <LoginPage></LoginPage>
        },
        {
            path:"/register",
            element: <RegisterPage></RegisterPage>
        }
    ]

}])