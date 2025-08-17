import { useQuery } from "@tanstack/react-query";

import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaEdit } from "react-icons/fa";
import { MdPassword } from "react-icons/md";
import { Link } from "react-router";
import UseAxiosSecure from "../hooks/UseAxiosSecure";
import { useAuth } from "../hooks/UseAuth";

const ProfilePage = () => {
  const axiosSecure = UseAxiosSecure();
  const { user } = useAuth();

  const { data: userData = {}, isLoading } = useQuery({
    queryKey: ['user', user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/user?email=${user?.email}`);
      return res.data;
    }
  });
  console.log(userData)
 

  if (isLoading) {
    return <div className="flex justify-center items-center h-64">
      <span className="loading loading-spinner loading-lg"></span>
    </div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6">
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6 text-white">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="relative">
              <img
                src={ userData.image  || user?.photoURL}
                alt="Profile"
                className="w-24 h-24 rounded-full border-4 border-white object-cover"
              />
              <button className="absolute bottom-0 right-0 bg-white p-2 rounded-full shadow-md">
                <FaEdit className="text-indigo-600" />
              </button>
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-2xl font-bold">{userData?.name || "No Name"}</h1>
              <p className="text-indigo-100">{userData?.role || "User"}</p>
            </div>
          </div>
        </div>

        {/* Profile Details */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Personal Information */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-800 border-b pb-2">
                Personal Information
              </h2>
              
              <div className="flex items-center gap-4">
                <div className="bg-indigo-100 p-3 rounded-full">
                  <FaUser className="text-indigo-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Full Name</p>
                  <p className="font-medium">{userData?.name || "Not provided"}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-indigo-100 p-3 rounded-full">
                  <FaEnvelope className="text-indigo-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email Address</p>
                  <p className="font-medium">{user?.email || "Not provided"}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-indigo-100 p-3 rounded-full">
                  <FaPhone className="text-indigo-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Phone Number</p>
                  <p className="font-medium">
                    {userData?.phoneNumber || "Not provided"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-indigo-100 p-3 rounded-full">
                  <FaMapMarkerAlt className="text-indigo-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Address</p>
                  <p className="font-medium">
                    {userData?.address || "Not provided"}
                  </p>
                </div>
              </div>
            </div>

            {/* Additional Information */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-800 border-b pb-2">
                Additional Information
              </h2>

              <div className="flex items-center gap-4">
                <div className="bg-indigo-100 p-3 rounded-full">
                  <FaUser className="text-indigo-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Member Since</p>
                  <p className="font-medium">
                    {new Date(userData?.created_at).toLocaleDateString() || "Unknown"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-indigo-100 p-3 rounded-full">
                  <FaUser className="text-indigo-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Total Pets Added</p>
                  <p className="font-medium">
                    {userData?.petsCount || 0}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-indigo-100 p-3 rounded-full">
                  <FaUser className="text-indigo-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Donations Made</p>
                  <p className="font-medium">
                    {userData?.donationsCount || 0}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/dashboard/profile_edit"
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
            >
              <FaEdit /> Edit Profile
            </Link>
            <Link
              to="/dashboard/change-password"
              className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-colors"
            >
              <MdPassword /> Change Password
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;