import { useQuery } from "@tanstack/react-query";
import React from "react";
import { useAuth } from "../hooks/UseAuth";
import UseAxiosSecure from "../hooks/UseAxiosSecure";

const PetAdoptionTable = () => {
  const { user, loader } = useAuth();
  const AxiosSecure = UseAxiosSecure();

  const { data: pets = [], isLoading, refetch } = useQuery({
    queryKey: ["mypet", user?.email],
    queryFn: async () => {
      const res = await AxiosSecure.get(`/mypet?email=${user?.email}`);
      return res.data;
    },
    enabled: !!user?.email && !loader,
  });

  if (isLoading || loader) {
    return (
      <div className="flex justify-center items-center min-h-[300px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }
  console.log(pets)

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Pet Adoption Dashboard</h1>
        <div className="relative">
          <input
            type="text"
            placeholder="Search pets..."
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <svg
            className="absolute left-3 top-2.5 h-5 w-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gradient-to-r from-blue-50 to-indigo-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  #
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Pet Image
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {pets.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-10">
                    <div className="flex flex-col items-center justify-center">
                      <svg
                        className="w-16 h-16 text-gray-400 mb-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1}
                          d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <p className="text-gray-500 text-lg">No pets found</p>
                      <p className="text-gray-400 text-sm mt-1">
                        Add a new pet to get started
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                pets.map((pet, index) => (
                  <tr
                    key={pet._id || index}
                    className="hover:bg-gray-50 transition-colors duration-150"
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {index + 1}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex-shrink-0 h-14 w-14">
                        <img
                          className="h-full w-full rounded-lg object-cover shadow-sm border border-gray-200"
                          src={pet.image || "https://via.placeholder.com/150"}
                          alt={pet.name}
                          onError={(e) => {
                            e.target.src = "https://via.placeholder.com/150";
                          }}
                        />
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-semibold text-gray-900">
                        {pet.name}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-700 capitalize">
                        {pet.category.label}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                      ${pet.adopted ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}>
                      {pet.adopted ? "Adopted" : "Available"}
                    </span>
                    </td>
                   <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button className="px-3 py-1 cursor-pointer bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors text-xs">
                        Update
                      </button>
                      <button className="px-3 py-1 cursor-pointer bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors text-xs">
                        Delete
                      </button>
                     
                        <button className="px-3 py-1 cursor-pointer bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors text-xs">
                         {pet.status ? "Adopted" : "Available"}
                        </button>
                    
                    </div>
                  </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PetAdoptionTable;