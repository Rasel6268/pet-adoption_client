import { useState } from 'react';
import { Link } from 'react-router';
import {
  FiMenu, FiHome, FiBook, FiUsers, FiShoppingCart,
  FiDollarSign, FiSettings, FiFolder, FiPlus, FiList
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
    { name: 'Dashboard', icon: <FiHome />, path: '/admin/dashboard' },
    {
      name: 'Category',
      icon: <FiFolder />,
      subItems: [
        { name: 'Add Category', icon: <FiPlus />, path: '/admin/add-category' },
        { name: 'Show Categories', icon: <FiList />, path: '/admin/allCategory' },
      ],
    },
    {
      name: 'Sub-Category',
      icon: <FiFolder />,
      subItems: [
        { name: 'Add Sub-Category', icon: <FiPlus />, path: '/admin/add-Subcategory' },
        { name: 'Show Sub-Category', icon: <FiList />, path: '/admin/sub_category' },
      ],
    },
    {
      name: 'Books', icon: <FiBook />,
      subItems: [
        { name: 'Add Book', icon: <FiPlus />, path: '/admin/books' },
        { name: 'All Books', icon: <FiList />, path: '/admin/All_Books' },
      ]
    },
    { name: 'Users', icon: <FiUsers />, path: '/admin/users' },
    { name: 'Orders', icon: <FiShoppingCart />, path: '/admin/orders' },
    { name: 'Sales', icon: <FiDollarSign />, path: '/admin/sales' },
    { name: 'Settings', icon: <FiSettings />, path: '/admin/settings' },
  ];

  return (
    <div className={`fixed lg:static z-30 h-full bg-indigo-800 text-white transition-all duration-300 ${isOpen ? 'w-64' : 'w-20'}`}>
      <div className="flex justify-between items-center p-4 border-b border-indigo-700">
        {isOpen && <h1 className="text-xl font-bold">Admin</h1>}
        <button onClick={toggleSidebar} className="p-2 hover:bg-indigo-700 rounded-md">
          <FiMenu className="text-xl" />
        </button>
      </div>

      <nav className="p-2 mt-2">
        {navItems.map((item) => (
          <div key={item.name} className="mb-1">
            {!item.subItems ? (
              <Link to={item.path}>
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
    </div>
  );
};

export default Sidebar;