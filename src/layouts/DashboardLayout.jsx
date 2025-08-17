import React, { useState } from "react";
import { Link, Outlet } from "react-router";
import {
  FiHome,
  FiPackage,
  FiUsers,
  FiSettings,
  FiHeart,
  FiPlus,
  FiList,
  FiShoppingCart,
  FiLogOut,
  FiCreditCard,
  FiBell,
  FiUser,
  FiMenu,
  FiDollarSign,
} from "react-icons/fi";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import useUserRole from "../hooks/useUserRole";
import { useAuth } from "../hooks/UseAuth";
import DarkMood from "../components/DarkMood";
import { isDark } from "../hooks/isDark"; // your dark mode hook

const DashboardLayout = () => {
  const [openDropdowns, setOpenDropdowns] = useState({});
  const { userRole, isLoading } = useUserRole();
  const role = userRole?.role;
  const { user } = useAuth();
  const { isDarkMode } = isDark();

  if (isLoading) {
    return (
      <div className="h-screen flex justify-center items-center">
        <span className="loading loading-spinner text-primary"></span>
      </div>
    );
  }

  const toggleDropdown = (name) => {
    setOpenDropdowns((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  const navItems = [
    { name: "Home", icon: <FiHome />, path: "/", roles: ["admin", "user"] },
    { name: "Dashboard", icon: <FiHome />, path: "/dashboard", roles: ["admin", "user"] },
    {
      name: "Pets",
      icon: <FiHeart />,
      roles: ["user", "admin"],
      subItems: [
        { name: "Add a Pet", icon: <FiPlus />, path: "/dashboard/addpet" },
        { name: "My Pets", icon: <FiList />, path: "/dashboard/mypet" },
      ],
    },
    {
      name: "Donations Campaign",
      icon: <FiDollarSign />,
      roles: ["user", "admin"],
      subItems: [
        { name: "Create Campaign", icon: <FiPlus />, path: "/dashboard/createDonation" },
        { name: "My Campaigns", icon: <FiList />, path: "/dashboard/mydonationcampaign" },
      ],
    },
    { name: "My Donations", icon: <FiCreditCard />, path: "/dashboard/mydonation", roles: ["user", "admin"] },
    { name: "Adoption Request", icon: <FiShoppingCart />, path: "/dashboard/adoptionRequest", roles: ["user", "admin"] },
    { name: "Users", icon: <FiUsers />, path: "/dashboard/user", roles: ["admin"] },
    { name: "All pets", icon: <FiUsers />, path: "/dashboard/all_pets", roles: ["admin"] },
    { name: "All Donation", icon: <FiUsers />, path: "/dashboard/alldonation", roles: ["admin"] },
    { name: "All Campaign", icon: <FiUsers />, path: "/dashboard/allDonationCampaign", roles: ["admin"] },
    { name: "Settings", icon: <FiSettings />, path: "/admin/settings", roles: ["admin"] },
  ];

  const filteredNavItems = navItems.filter(
    (item) => !item.roles || item.roles.includes(role)
  );

  return (
    <div className={`drawer lg:drawer-open ${isDarkMode ? "bg-gray-900 text-gray-700" : "bg-gray-50 text-gray-900"}`}>
      <input id="my-drawer" type="checkbox" className="drawer-toggle" />

      {/* Main Content Area */}
      <div className="drawer-content flex flex-col">
        {/* Top Navigation */}
        <header className={`${isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"} sticky top-0 z-50 shadow-sm border-b`}>
          <div className="navbar px-6">
            <div className="flex-1">
              <label htmlFor="my-drawer" className="btn btn-ghost lg:hidden mr-2 p-2">
                <FiMenu className={`${isDarkMode ? "text-gray-200" : "text-gray-600"} h-5 w-5`} />
              </label>
              <h1 className="text-xl font-semibold">{role} Dashboard</h1>
            </div>

            <div className="flex-none gap-4">
              <div className="dropdown dropdown-end">
                <button className="btn btn-ghost btn-circle relative">
                  <div className="indicator">
                    <FiBell className={`${isDarkMode ? "text-gray-200" : "text-gray-600"} h-5 w-5`} />
                    <span className="badge badge-xs badge-error indicator-item animate-pulse"></span>
                  </div>
                </button>
              </div>

              <div className="dropdown dropdown-end">
                <div tabIndex={0} className="flex items-center gap-2 cursor-pointer">
                  <div className="avatar placeholder">
                    <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-full w-9 h-9 flex items-center justify-center">
                      <img src={user?.photoURL} alt="" />
                    </div>
                  </div>
                  <span className="hidden md:inline-block text-sm font-medium capitalize">{role}</span>
                </div>
                <ul className={`${isDarkMode ? "bg-gray-800 border-gray-700 text-gray-200" : "bg-white border-gray-100 text-gray-900"} dropdown-content menu p-2 shadow-lg rounded-box w-56 mt-2 divide-y`}>
                  <li>
                    <Link to="/dashboard/profile" className="text-sm hover:bg-indigo-50 hover:text-indigo-600 p-2 rounded-md flex items-center">
                      <FiUser className="mr-2" /> Profile
                    </Link>
                  </li>
                  <li>
                    <a className="text-sm hover:bg-indigo-50 hover:text-indigo-600 p-2 rounded-md flex items-center">
                      <FiSettings className="mr-2" /> Settings
                    </a>
                  </li>
                  <li>
                    <a className="text-sm text-red-500 hover:bg-red-50 p-2 rounded-md flex items-center">
                      <FiLogOut className="mr-2" /> Logout
                    </a>
                  </li>
                </ul>
              </div>

              <DarkMood />
            </div>
          </div>
        </header>

        {/* Main Dashboard Content */}
        <main className={`flex-1 p-6 min-h-[calc(100vh-64px)] ${isDarkMode ? "bg-gray-900" : "bg-gray-50"}`}>
          <div className="max-w-full mx-auto">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Sidebar */}
      <div className={`drawer-side ${isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"}`}>
        <label htmlFor="my-drawer" className="drawer-overlay"></label>
        <aside className="menu w-80 h-full flex flex-col">
          <div className="px-6 py-5 mb-2 border-b">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center">
                <FiPackage className="text-white text-lg" />
              </div>
              <h2 className="text-2xl font-bold">
                Pawfect <span className="text-indigo-600">Homes</span>
              </h2>
            </div>
            <p className="text-xs text-gray-400 mt-2">Premium Pet Management</p>
          </div>

          <ul className="flex-1 px-3 py-4 overflow-y-auto">
            {filteredNavItems.map((item) => (
              <li key={item.name} className="mb-1">
                {!item.subItems ? (
                  <Link
                    to={item.path}
                    className={`flex items-center p-3 rounded-lg transition-colors ${isDarkMode ? "text-gray-200 hover:bg-indigo-700" : "text-gray-700 hover:bg-indigo-50 hover:text-indigo-600"}`}
                  >
                    <span className="text-lg">{item.icon}</span>
                    <span className="ml-3">{item.name}</span>
                  </Link>
                ) : (
                  <details open={openDropdowns[item.name]} onClick={() => toggleDropdown(item.name)}>
                    <summary className={`flex items-center p-3 rounded-lg cursor-pointer transition-colors ${isDarkMode ? "text-gray-200 hover:bg-indigo-700" : "text-gray-700 hover:bg-indigo-50 hover:text-indigo-600"}`}>
                      <span className="text-lg">{item.icon}</span>
                      <span className="ml-3 flex-1">{item.name}</span>
                      <span className="text-sm">{openDropdowns[item.name] ? <FaAngleUp /> : <FaAngleDown />}</span>
                    </summary>
                    <ul className="ml-8 mt-1 space-y-1 pl-2 border-l-2 border-indigo-200">
                      {item.subItems.map((subItem) => (
                        <li key={subItem.name}>
                          <Link
                            to={subItem.path}
                            className={`flex items-center p-2 text-sm rounded-lg transition-colors ${isDarkMode ? "text-gray-300 hover:bg-indigo-700" : "text-gray-600 hover:bg-indigo-50 hover:text-indigo-600"}`}
                          >
                            <span className="mr-2">{subItem.icon}</span>
                            {subItem.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
              </li>
            ))}
          </ul>

          <div className={`p-4 border-t ${isDarkMode ? "border-gray-700" : "border-gray-100"}`}>
            <div className={`flex items-center gap-3 mb-4 p-3 rounded-lg ${isDarkMode ? "bg-gray-700" : "bg-gray-50"}`}>
              <div className="avatar placeholder">
                <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-full w-10 h-10">
                  <span className="text-sm font-medium">U</span>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium capitalize">{role} User</p>
                <p className="text-xs text-gray-400">admin@petcare.com</p>
              </div>
            </div>
            <button className="flex items-center w-full py-2 px-4 rounded-lg text-gray-700 hover:bg-red-50 hover:text-red-500 transition-all text-sm font-medium">
              <FiLogOut className="mr-3" />
              <span>Logout</span>
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default DashboardLayout;
