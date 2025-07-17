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
import AdoptionRequestsTable from "../pages/AdoptionRequestsTable";
import UsersTable from "../pages/admin/UsersTable";
import AllDonationCampaigns from "../pages/AllDonationCampaigns";
import DonationDetails from "../pages/DonationDetails";
import UseAxiosSecure from "../hooks/UseAxiosSecure";
import AllPets from "../pages/admin/AllPets";
import Payment from "../pages/Payment";
import MyDonations from "../pages/MyDonations";
import AllDonations from "../pages/admin/AllDonations";
import Forbidden from "../pages/forbidden/Forbidden";
import AdminRoute from "./AdminRoute";
import EditCampaign from "../pages/EditCampaign";
import UpdatePet from "../pages/UpdatePet";
import AllDonationCampaign from "../pages/admin/AllDonationCampaign";

const axiosSecure = UseAxiosSecure()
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
        },
        {
            path:'/alldonationcampaign',
            element:<AllDonationCampaigns></AllDonationCampaigns>
        },
        {
            path:'/donationDetails/:id',
            loader:({params})=> axiosSecure.get(`/donation_details/${params.id}`),
            element: <DonationDetails></DonationDetails>
        },
        {
            path:'/forbidden',
            element: <Forbidden></Forbidden>
        },
        {
            path:'/edit_campaign/:id',
            loader:({params})=> axiosSecure.get(`/detailsCampaign/${params.id}`),
            element:<EditCampaign></EditCampaign>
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
        },
        {
          path:'/dashboard/adoptionRequest',
          element: <AdoptionRequestsTable></AdoptionRequestsTable>
        },
        {
            path:'/dashboard/user',
            element: <AdminRoute><UsersTable></UsersTable></AdminRoute>
        },
        {
            path: '/dashboard/all_pets',
            element: <AdminRoute><AllPets></AllPets></AdminRoute>
        },
        {
            path:'/dashboard/payment/:id',
            element: <Payment></Payment>
        },
        {
            path:'/dashboard/mydonation',
            element: <MyDonations></MyDonations>
        },
        {
            path:'/dashboard/alldonation',
            element: <AdminRoute><AllDonations></AllDonations></AdminRoute>
        },
        {
            path:'/updatePet/:id',
            loader:({params})=> axiosSecure.get(`/pet_details/${params.id}`) ,
            element: <UpdatePet></UpdatePet>
        },
        {
            path:'/dashboard/allDonationCampaign',
            element:<AllDonationCampaign></AllDonationCampaign>
        }
    ]
}
])