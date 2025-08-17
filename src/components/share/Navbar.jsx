import React from "react";
import { FaPaw } from "react-icons/fa";
import { useAuth } from "../../hooks/UseAuth";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router";
import DarkMood from "../DarkMood";
import { isDark } from "../../hooks/isDark";

const Navbar = () => {
  const { user: isLoggedIn, userLogOut } = useAuth();
  const navigate = useNavigate();
  const { isDarkMode } = isDark();

  const logoutHandler = () => {
    userLogOut()
      .then(() => {
        toast.success("Logout successful");
        navigate("/login");
      })
      .catch((err) => {
        toast.error(err.message);
      });
  };

  return (
    <div className={`navbar sticky top-0 z-50 shadow-md transition-colors duration-300 ${
      isDarkMode ? "bg-gray-800 text-gray-100" : "bg-base-100 text-gray-800"
    }`}>
      {/* Mobile menu button */}
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className={`menu menu-sm dropdown-content mt-3 w-52 p-2 shadow rounded-box z-50 ${
              isDarkMode ? "bg-gray-700" : "bg-base-100"
            }`}
          >
            <li><Link to="/">Home</Link></li>
            <li><Link to="/pets">Pet Listing</Link></li>
            <li><Link to="/alldonationcampaign">Donation Campaigns</Link></li>
            {!isLoggedIn && (
              <>
                <li><Link to="/login">Login</Link></li>
                <li><Link to="/register">Register</Link></li>
              </>
            )}
          </ul>
        </div>
        {/* Logo */}
        <Link to="/" className="flex items-center text-xl ml-2">
          <FaPaw className={`text-2xl mr-2 ${
            isDarkMode ? "text-blue-400" : "text-primary"
          }`} />
          <span className={`font-bold ${
            isDarkMode ? "text-blue-400" : "text-primary"
          }`}>Pawfect</span>
          <span className={`font-bold ${
            isDarkMode ? "text-blue-300" : "text-secondary"
          }`}>Homes</span>
        </Link>
      </div>

      {/* Desktop menu */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-1">
          <li>
            <Link 
              to="/" 
              className={`font-medium hover:${
                isDarkMode ? "text-blue-400" : "text-primary"
              }`}
            >
              Home
            </Link>
          </li>
          <li>
            <Link 
              to="/pets" 
              className={`font-medium hover:${
                isDarkMode ? "text-blue-400" : "text-primary"
              }`}
            >
              Pet Listing
            </Link>
          </li>
          <li>
            <Link 
              to="/alldonationcampaign" 
              className={`font-medium hover:${
                isDarkMode ? "text-blue-400" : "text-primary"
              }`}
            >
              Donation Campaigns
            </Link>
          </li>
        </ul>
      </div>

      {/* User section */}
      <div className="navbar-end gap-4">
        {!isLoggedIn ? (
          <div className="hidden lg:flex gap-2">
            <Link 
              to="/login" 
              className={`btn btn-sm ${
                isDarkMode 
                  ? "btn-outline text-blue-400 border-blue-400 hover:bg-gray-700" 
                  : "btn-outline btn-primary"
              }`}
            >
              Login
            </Link>
            <Link 
              to="/register" 
              className={`btn btn-sm ${
                isDarkMode 
                  ? "bg-blue-600 hover:bg-blue-700 text-white" 
                  : "btn-primary"
              }`}
            >
              Register
            </Link>
          </div>
        ) : (
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div className={`w-10 rounded-full ${
                isDarkMode ? "bg-gray-700" : "bg-primary/10"
              } flex items-center justify-center`}>
                {isLoggedIn.photoURL ? (
                  <img 
                    src={isLoggedIn.photoURL} 
                    alt={isLoggedIn.displayName || "User"} 
                    className="w-full h-full rounded-full"
                  />
                ) : (
                  <span className="text-lg">
                    {isLoggedIn.displayName?.charAt(0) || "U"}
                  </span>
                )}
              </div>
            </div>
            <ul
              tabIndex={0}
              className={`menu menu-sm dropdown-content mt-3 w-52 p-2 shadow rounded-box z-50 ${
                isDarkMode ? "bg-gray-700" : "bg-base-100"
              }`}
            >
              <li><Link to="/dashboard">Dashboard</Link></li>
              <li><button onClick={logoutHandler}>Logout</button></li>
            </ul>
          </div>
        )}
        <DarkMood />
      </div>
    </div>
  );
};

export default Navbar;