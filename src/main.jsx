import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router";
import { router } from "./Routes/Router.jsx";
import AuthProvider from "./context/auth/AuthProvider.jsx";
import { ToastContainer } from "react-toastify";
import {QueryClient, QueryClientProvider} from '@tanstack/react-query'
import DarkMoodProvider from "./context/DarkMood/DarkMoodProvider.jsx";


const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <DarkMoodProvider>
        <AuthProvider>
        <RouterProvider router={router}></RouterProvider>
        <ToastContainer />
      </AuthProvider>
      </DarkMoodProvider>
    </QueryClientProvider>
  </StrictMode>
);
