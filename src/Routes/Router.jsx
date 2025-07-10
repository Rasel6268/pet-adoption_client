import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import LoginPage from "../pages/auth/Login";
import RegisterPage from "../pages/auth/Register";
import DashboardLayout from "../layouts/DashboardLayout";
import Dashboard from "../pages/Dashboard";
import PetForm from "../pages/PetForm";
import PetAdoptionTable from "../pages/Mypets";
import CreateDonation from "../pages/CreateDonation";
import MyDonationCampaigns from "../pages/MyDonationCampaigns";
import Allpet from "../pages/Allpet";
import PetDetails from "../pages/petDetails";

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
        },
        {
            path:'/pets',
            element: <Allpet></Allpet>
        },
        {
            path:'/pet_details/:id',
            element: <PetDetails></PetDetails>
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
        },
        {
            path:'dashboard/mypet',
            element: <PetAdoptionTable></PetAdoptionTable>
        },
        {
            path:'/dashboard/createDonation',
            element:<CreateDonation></CreateDonation>
        },
        {
            path:'/dashboard/mydonationcampaign',
            element:<MyDonationCampaigns></MyDonationCampaigns>
        }
    ]
}
])