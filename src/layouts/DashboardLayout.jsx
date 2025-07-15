import React, { useState } from "react";
import { Link, Outlet } from "react-router";
import { 
  FiHome, FiPackage, FiUsers, FiSettings, FiHeart, FiPlus, 
  FiList, FiShoppingCart, FiBarChart2, FiLogOut, 
  FiCreditCard, FiBell, FiUser, FiMenu, FiDollarSign,  
} from "react-icons/fi";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";

const DashboardLayout = () => {
  const [openDropdowns, setOpenDropdowns] = useState({});

  const toggleDropdown = (name) => {
    setOpenDropdowns((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  const navItems = [
     { name: 'Home', icon: <FiHome />, path: '/' },
    { name: 'Dashboard', icon: <FiHome />, path: '/dashboard' },
    {
      name: 'Pets',
      icon: <FiHeart />,
      subItems: [
        { name: 'Add a Pet', icon: <FiPlus />, path: '/dashboard/addpet' },
        { name: 'My Pets', icon: <FiList />, path: '/dashboard/mypet' },
      ],
    },
    {
      name: 'Donations',
      icon: <FiDollarSign />,
      subItems: [
        { name: 'Create Campaign', icon: <FiPlus />, path: '/dashboard/createDonation' },
        { name: 'My Campaigns', icon: <FiList />, path: '/dashboard/mydonationcampaign' },
      ],
    },
    { name: 'My Donations', icon: <FiCreditCard />, path: '/dashboard/mydonation' },
    { name: 'Adoption Request', icon: <FiShoppingCart />, path: '/dashboard/adoptionRequest' },
    { name: 'Users', icon: <FiUsers />, path: '/dashboard/user' },
    { name: 'All pets', icon: <FiUsers />, path: '/dashboard/all_pets' },
    ///dashboard/alldonation
    { name: 'All Donation', icon: <FiUsers />, path: '/dashboard/alldonation' },

    { name: 'Settings', icon: <FiSettings />, path: '/admin/settings' },
  ];

  return (
    <div className="drawer lg:drawer-open">
      <input id="my-drawer" type="checkbox" className="drawer-toggle" />
      
      {/* Main Content Area */}
      <div className="drawer-content flex flex-col">
        {/* Top Navigation Bar */}
        <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
          <div className="navbar px-6">
            <div className="flex-1">
              <label htmlFor="my-drawer" className="btn btn-ghost lg:hidden mr-2 p-2">
                <FiMenu className="h-5 w-5 text-gray-600" />
              </label>
              <h1 className="text-xl font-semibold text-gray-800">Dashboard Overview</h1>
            </div>
            
            <div className="flex-none gap-4">
              <div className="dropdown dropdown-end">
                <button className="btn btn-ghost btn-circle relative">
                  <div className="indicator">
                    <FiBell className="h-5 w-5 text-gray-600" />
                    <span className="badge badge-xs badge-error indicator-item animate-pulse"></span>
                  </div>
                </button>
                <div tabIndex={0} className="dropdown-content menu p-4 shadow-lg bg-white rounded-box w-80 mt-4 border border-gray-100">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-medium text-gray-900">Notifications</h3>
                    <button className="text-xs text-blue-600">Mark all as read</button>
                  </div>
                  <div className="space-y-3">
                    <div className="p-3 rounded-lg bg-blue-50 border-l-4 border-blue-500">
                      <p className="text-sm font-medium">New parcel received</p>
                      <p className="text-xs text-gray-500">2 minutes ago</p>
                    </div>
                    <div className="p-3 rounded-lg">
                      <p className="text-sm font-medium">Payment processed</p>
                      <p className="text-xs text-gray-500">1 hour ago</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="dropdown dropdown-end">
                <div tabIndex={0} className="flex items-center gap-2 cursor-pointer">
                  <div className="avatar placeholder">
                    <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-full w-9 h-9 flex items-center justify-center">
                      <span className="text-sm font-medium">U</span>
                    </div>
                  </div>
                  <span className="hidden md:inline-block text-sm font-medium">Admin</span>
                </div>
                <ul tabIndex={0} className="dropdown-content menu p-2 shadow-lg bg-white rounded-box w-56 mt-2 border border-gray-100 divide-y divide-gray-100">
                  <li>
                    <a className="text-sm hover:bg-gray-50">
                      <FiUser className="mr-2 text-gray-500" /> 
                      <span>Profile</span>
                    </a>
                  </li>
                  <li>
                    <a className="text-sm hover:bg-gray-50">
                      <FiSettings className="mr-2 text-gray-500" /> 
                      <span>Settings</span>
                    </a>
                  </li>
                  <li>
                    <a className="text-sm text-red-500 hover:bg-red-50">
                      <FiLogOut className="mr-2" /> 
                      <span>Logout</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-6 bg-gray-50 min-h-[calc(100vh-64px)]">
          <div className="max-w-full mx-auto">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Sidebar */}
      <div className="drawer-side">
        <label htmlFor="my-drawer" className="drawer-overlay"></label>
        
        <aside className="menu bg-white w-80 h-full flex flex-col border-r border-gray-100">
          <div className="px-6 py-5 mb-2 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center">
                <FiPackage className="text-white text-lg" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">
                Pet<span className="text-indigo-600">Care</span>
              </h2>
            </div>
            <p className="text-xs text-gray-500 mt-2">Premium Pet Management</p>
          </div>
          
          <ul className="flex-1 px-3 py-4 overflow-y-auto">
            {navItems.map((item) => (
              <li key={item.name} className="mb-1">
                {!item.subItems ? (
                  <Link 
                    to={item.path} 
                    className="flex items-center p-3 rounded-lg hover:bg-indigo-50 text-gray-700 hover:text-indigo-600 transition-colors"
                  >
                    <span className="text-lg">{item.icon}</span>
                    <span className="ml-3">{item.name}</span>
                  </Link>
                ) : (
                  <>
                    <details open={openDropdowns[item.name]} onClick={() => toggleDropdown(item.name)}>
                      <summary className="flex items-center p-3 rounded-lg hover:bg-indigo-50 text-gray-700 hover:text-indigo-600 transition-colors cursor-pointer">
                        <span className="text-lg">{item.icon}</span>
                        <span className="ml-3 flex-1">{item.name}</span>
                        <span className="text-sm">
                          {openDropdowns[item.name] ? <FaAngleUp /> : <FaAngleDown />}
                        </span>
                      </summary>
                      <ul className="ml-8 mt-1 space-y-1 pl-2 border-l-2 border-indigo-200">
                        {item.subItems.map((subItem) => (
                          <li key={subItem.name}>
                            <Link
                              to={subItem.path}
                              className="flex items-center p-2 text-sm rounded-lg hover:bg-indigo-50 text-gray-600 hover:text-indigo-600 transition-colors"
                            >
                              <span className="mr-2">{subItem.icon}</span>
                              {subItem.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  </>
                )}
              </li>
            ))}
          </ul>
          
          <div className="p-4 border-t border-gray-100">
            <div className="flex items-center gap-3 mb-4 p-3 rounded-lg bg-gray-50">
              <div className="avatar placeholder">
                <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-full w-10 h-10">
                  <span className="text-sm font-medium">U</span>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">Admin User</p>
                <p className="text-xs text-gray-500">admin@petcare.com</p>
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