import { useForm } from "react-hook-form";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { FaUser, FaPhone, FaMapMarkerAlt, FaLink } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

import { useAuth } from "../hooks/UseAuth";
import UseAxiosSecure from "../hooks/UseAxiosSecure";
import { toast } from "react-toastify";

const EditProfilePage = () => {
  const axiosSecure = UseAxiosSecure();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch
  } = useForm();

  const { data: userData = {}, isLoading } = useQuery({
    queryKey: ['user', user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/user?email=${user?.email}`);
      return res.data;
    }
  });

  const mutation = useMutation({
    mutationFn: (updatedData) => axiosSecure.patch(`/update-profile?email=${user?.email}`, updatedData),
    onSuccess: () => {
      toast.success('Profile updated successfully!', {
        style: {
          background: '#4BB543',
          color: '#fff',
        },
        iconTheme: {
          primary: '#fff',
          secondary: '#4BB543',
        }
      });
      queryClient.invalidateQueries(['user', user?.email]);
    },
    onError: (error) => {
      toast.error(`Failed to update profile: ${error.message}`, {
        style: {
          background: '#FF3333',
          color: '#fff',
        }
      });
    }
  });

  const onSubmit = (data) => {
    mutation.mutate(data);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
          <h1 className="text-2xl font-bold">Edit Your Profile</h1>
          <p className="text-indigo-100">Update your personal information</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          {/* Profile Picture URL */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Profile Image URL</label>
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0 h-16 w-16 rounded-full border-2 border-white shadow-md overflow-hidden">
                <img
                  src={watch('photoURL') || userData?.photoURL || "https://i.ibb.co/M1q7YgV/default-avatar.png"}
                  alt="Profile preview"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaLink className="text-gray-400" />
                </div>
                <input
                  type="url"
                  {...register("photoURL")}
                  defaultValue={userData?.photoURL}
                  className="pl-10 w-full rounded-lg border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2 px-4"
                  placeholder="https://example.com/your-photo.jpg"
                />
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-1">Paste a direct image URL for your profile picture</p>
          </div>

          {/* Name Field */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Full Name</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaUser className="text-gray-400" />
              </div>
              <input
                type="text"
                {...register("name", { required: "Name is required" })}
                defaultValue={userData?.name}
                className={`pl-10 w-full rounded-lg border ${errors.name ? 'border-red-500' : 'border-gray-300'} shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2 px-4`}
                placeholder="John Doe"
              />
            </div>
            {errors.name && (
              <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
            )}
          </div>

          {/* Email Field (readonly) */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Email Address</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MdEmail className="text-gray-400" />
              </div>
              <input
                type="email"
                value={user?.email}
                readOnly
                className="pl-10 w-full rounded-lg border border-gray-300 bg-gray-100 shadow-sm py-2 px-4 cursor-not-allowed"
              />
            </div>
          </div>

          {/* Phone Field */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Phone Number</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaPhone className="text-gray-400" />
              </div>
              <input
                type="tel"
                {...register("phoneNumber")}
                defaultValue={userData?.phoneNumber}
                className="pl-10 w-full rounded-lg border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2 px-4"
                placeholder="+1 (555) 123-4567"
              />
            </div>
          </div>

          {/* Address Field */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Address</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 pt-3 pointer-events-none">
                <FaMapMarkerAlt className="text-gray-400" />
              </div>
              <textarea
                {...register("address")}
                defaultValue={userData?.address}
                rows={3}
                className="pl-10 w-full rounded-lg border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2 px-4"
                placeholder="123 Main St, City, Country"
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex justify-between pt-6 border-t border-gray-200">
            <button
              type="button"
              className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors duration-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={mutation.isLoading}
              className={`px-6 py-2 rounded-lg text-white transition-colors duration-200 flex items-center justify-center ${
                mutation.isLoading 
                  ? 'bg-indigo-400' 
                  : 'bg-indigo-600 hover:bg-indigo-700 shadow-md hover:shadow-lg'
              }`}
            >
              {mutation.isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Saving...
                </>
              ) : (
                'Save Changes'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfilePage;