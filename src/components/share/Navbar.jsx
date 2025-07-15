import React from "react";
import { FaPaw } from "react-icons/fa";
import { useAuth } from "../../hooks/UseAuth";
import { auth } from "../../firebaseConfig/firebaseConfig";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router";


const Navbar = () => {
  const { user: isLoggedIn, userLogOut } = useAuth();
  const navigate = useNavigate()
  

  const logoutHandler = () => {
    userLogOut()
      .then(() => {
        toast.success("Logout successful");
        navigate("/login")

      })
      .catch((err) => {
        toast.error(err.message);
      });
  };
  console.log(isLoggedIn)

  return (
    <div className="navbar bg-base-100 shadow-md sticky top-0 z-50">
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
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-2 shadow"
          >
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/pets">Pet Listing</a>
            </li>
            <li>
              <a href="/alldonationcampaign">Donation Campaigns</a>
            </li>
            {!isLoggedIn && (
              <>
                <li>
                  <a href="/login">Login</a>
                </li>
                <li>
                  <a href="/register">Register</a>
                </li>
              </>
            )}
          </ul>
        </div>
        {/* Logo */}
        <a href="/" className="flex items-center text-xl ml-2">
          <FaPaw className="text-primary text-2xl mr-2" />
          <span className="font-bold text-primary">Pawfect</span>
          <span className="font-bold text-secondary">Homes</span>
        </a>
      </div>

      {/* Desktop menu */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-1">
          <li>
            <a href="/" className="font-medium hover:text-primary">
              Home
            </a>
          </li>
          <li>
            <a href="/pets" className="font-medium hover:text-primary">
              Pet Listing
            </a>
          </li>
          <li>
            <Link to="/alldonationcampaign" className="font-medium hover:text-primary">
              Donation Campaigns
            </Link>
          </li>
        </ul>
      </div>

      {/* User section */}
      <div className="navbar-end gap-4">
        {!isLoggedIn ? (
          <div className="hidden lg:flex gap-2">
            <a href="/login" className="btn btn-outline btn-primary btn-sm">
              Login
            </a>
            <a href="/register" className="btn btn-primary btn-sm">
              Register
            </a>
          </div>
        ) : (
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="w-10 rounded-full bg-primary/10 flex items-center justify-center">
               <img src={isLoggedIn.photoURL} alt={isLoggedIn.displayName} />
              </div>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-2 shadow"
            >
              <li>
                <a href="/dashboard">Dashboard</a>
              </li>
              <li>
                <button onClick={logoutHandler} href="/logout">
                  Logout
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
