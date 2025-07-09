import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import LoginPage from "../pages/auth/Login";
import RegisterPage from "../pages/auth/Register";
import DashboardLayout from "../layouts/DashboardLayout";
import Dashboard from "../pages/Dashboard";
import PetForm from "../pages/PetForm";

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

},
{
    path:"/",
    element: <DashboardLayout></DashboardLayout>,
    children: [
        {
            path:'/dashboard',
            element: <Dashboard></Dashboard>,
           
        },
        {
             path:"/dashboard/addpet",
             element: <PetForm></PetForm>
        }
    ]
}
])