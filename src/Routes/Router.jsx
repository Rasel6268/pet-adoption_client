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
import PrivateRoute from "./PrivateRoute";
import ProfilePage from "../pages/ProfilePage";
import EditProfilePage from "../pages/EditProfilePage";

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
            element: <PrivateRoute><EditCampaign></EditCampaign></PrivateRoute>
        }
    ]

},
{
    path:"/",
    element: <DashboardLayout></DashboardLayout>,
    children: [
        {
            path:'/dashboard',
            element: <PrivateRoute><Dashboard></Dashboard></PrivateRoute>,
           
        },
        {
             path:"/dashboard/addpet",
             element: <PrivateRoute><PetForm></PetForm></PrivateRoute>
        },
        {
            path:'dashboard/mypet',
            element: <PrivateRoute><PetAdoptionTable></PetAdoptionTable></PrivateRoute>
        },
        {
            path:'/dashboard/createDonation',
            element: <PrivateRoute><CreateDonation></CreateDonation></PrivateRoute>
        },
        {
            path:'/dashboard/mydonationcampaign',
            element: <PrivateRoute>:<MyDonationCampaigns></MyDonationCampaigns></PrivateRoute>
        },
        {
          path:'/dashboard/adoptionRequest',
          element: <PrivateRoute><AdoptionRequestsTable></AdoptionRequestsTable></PrivateRoute>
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
            element: <PrivateRoute><Payment></Payment></PrivateRoute>
        },
        {
            path:'/dashboard/mydonation',
            element: <PrivateRoute><MyDonations></MyDonations></PrivateRoute>
        },
        {
            path:'/dashboard/alldonation',
            element: <AdminRoute><AllDonations></AllDonations></AdminRoute>
        },
        {
            path:'/updatePet/:id',
            loader:({params})=> axiosSecure.get(`/pet_details/${params.id}`) ,
            element: <PrivateRoute><UpdatePet></UpdatePet></PrivateRoute>
        },
        {
            path:'/dashboard/allDonationCampaign',
            element:<AdminRoute><AllDonationCampaign></AllDonationCampaign></AdminRoute>
        },
        {
            path:'/dashboard/profile',
            element: <PrivateRoute><ProfilePage></ProfilePage></PrivateRoute>
        },
        {
            path:'/dashboard/profile_edit',
            element:<EditProfilePage></EditProfilePage>
        }
    ]
}
])