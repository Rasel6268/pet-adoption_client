import { useState } from 'react';
import { Link } from 'react-router';
import {
  FiMenu, FiHome, FiBook, FiUsers, FiShoppingCart,
  FiDollarSign, FiSettings, FiPlus, FiList, FiUser,
  FiHeart, FiFolder, FiBookOpen, FiBarChart2, FiCreditCard
} from 'react-icons/fi';
import { FaAngleDown, FaAngleUp } from 'react-icons/fa';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const [openDropdowns, setOpenDropdowns] = useState({});

  const toggleDropdown = (name) => {
    setOpenDropdowns((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  const navItems = [
    { name: 'Dashboard', icon: <FiHome />, path: '/dashboard' },
    {
      name: 'Pets',
      icon: <FiHeart />, // Using FiHeart for Pets since FiPaw isn't available
      subItems: [
        { name: 'Add a Pet', icon: <FiPlus />, path: '/dashboard/addpet' },
        { name: 'My Pets', icon: <FiList />, path: '/dashboard/mypet' },
      ],
    },
    {
      name: 'Donations',
      icon: <FiDollarSign />,
      subItems: [
        { name: 'Create Campaign', icon: <FiPlus />, path: '/dashboard/create_donation_Campaign' },
        { name: 'My Campaigns', icon: <FiList />, path: '/dashboard/myCampaign' },
      ],
    },
    {
      name: 'Books', 
      icon: <FiBookOpen />,
      subItems: [
        { name: 'Add Book', icon: <FiPlus />, path: '/admin/books' },
        { name: 'All Books', icon: <FiList />, path: '/admin/All_Books' },
      ]
    },
    { name: 'My Donations', icon: <FiCreditCard />, path: '/dashboard/mydonation' },
    { name: 'Orders', icon: <FiShoppingCart />, path: '/admin/orders' },
    { name: 'Sales', icon: <FiBarChart2 />, path: '/admin/sales' },
    { name: 'Users', icon: <FiUsers />, path: '/admin/users' },
    { name: 'Settings', icon: <FiSettings />, path: '/admin/settings' },
  ];

  return (
    <div className={`fixed lg:static z-30 h-full bg-indigo-800 text-white transition-all duration-300 flex flex-col ${isOpen ? 'w-64' : 'w-20'}`}>
      {/* Logo Section */}
      <div className="flex justify-between items-center p-4 border-b border-indigo-700">
        {isOpen ? (
          <div className="flex items-center">
            <FiHeart className="text-2xl mr-2" />
            <h1 className="text-xl font-bold">Pawfect Homes Admin</h1>
          </div>
        ) : (
          <FiHeart className="text-2xl mx-auto" />
        )}
        <button 
          onClick={toggleSidebar} 
          className="p-2 hover:bg-indigo-700 rounded-md transition-colors"
        >
          <FiMenu className="text-xl" />
        </button>
      </div>

      {/* User Profile */}
      <div className={`flex items-center p-4 border-b border-indigo-700 ${!isOpen && 'justify-center'}`}>
        <div className="bg-indigo-600 rounded-full p-2">
          <FiUser className="text-xl" />
        </div>
        {isOpen && (
          <div className="ml-3">
            <p className="font-medium">Admin User</p>
            <p className="text-xs text-indigo-200">admin@example.com</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="p-2 mt-2 flex-1 overflow-y-auto">
        {navItems.map((item) => (
          <div key={item.name} className="mb-1">
            {!item.subItems ? (
              <Link 
                to={item.path} 
                className="block"
              >
                <div className={`flex items-center p-3 rounded-md hover:bg-indigo-700 transition-colors ${isOpen ? 'justify-start' : 'justify-center'}`}>
                  <span className="text-xl">{item.icon}</span>
                  {isOpen && <span className="ml-3">{item.name}</span>}
                </div>
              </Link>
            ) : (
              <div>
                <button
                  onClick={() => toggleDropdown(item.name)}
                  className={`w-full flex items-center p-3 rounded-md hover:bg-indigo-700 transition-colors ${isOpen ? 'justify-between' : 'justify-center'}`}
                >
                  <div className="flex items-center">
                    <span className="text-xl">{item.icon}</span>
                    {isOpen && <span className="ml-3">{item.name}</span>}
                  </div>
                  {isOpen && (
                    <span className="text-sm ml-auto">
                      {openDropdowns[item.name] ? <FaAngleUp /> : <FaAngleDown />}
                    </span>
                  )}
                </button>
                {openDropdowns[item.name] && isOpen && (
                  <div className="ml-8 space-y-2 mt-1 pl-2 border-l-2 border-indigo-600">
                    {item.subItems.map((subItem) => (
                      <Link
                        key={subItem.name}
                        to={subItem.path}
                        className="flex items-center p-2 text-sm rounded hover:bg-indigo-700 transition-colors"
                      >
                        <span className="mr-2">{subItem.icon}</span>
                        {subItem.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Footer/Collapsed Info */}
      {!isOpen && (
        <div className="p-2 text-xs text-center text-indigo-300 mb-4">
          PetCare
        </div>
      )}
    </div>
  );
};

export default Sidebar;