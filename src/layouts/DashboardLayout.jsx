import { useState } from 'react';
import { Outlet } from 'react-router';
import Navbar from '../components/share/Navbar';
import { useAuth } from '../hooks/UseAuth';
import Sidebar from '../components/Sidebar';
const DashboardLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(true);


    const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
    const { user } = useAuth()


    return (
        <div className="flex h-screen">
            {
                user && <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
            }

            <div className={`flex-1 flex flex-col transition-all duration-300`}>
                {
                    user && <Navbar toggleSidebar={toggleSidebar} />
                }

                <main className="flex-1 overflow-y-auto bg-gray-50">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;