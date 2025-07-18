import { useQuery } from "@tanstack/react-query";
import React from "react";
import { FaEdit, FaTrash, FaCheck, FaTimes, FaEye } from "react-icons/fa";
import UseAxiosSecure from "../../hooks/UseAxiosSecure";

import { format } from "date-fns";
import { toast } from "react-toastify";
import { Link } from "react-router";
import Swal from "sweetalert2";

const AllPets = () => {
  const axiosSecure = UseAxiosSecure();

  const {
    data: allPets = [],
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["allpets"],
    queryFn: async () => {
      const res = await axiosSecure.get("/all-pet");
      return res.data;
    },
  });

  const handleDeletePet = async (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You will not be able to recover this pet!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const { data } = await axiosSecure.delete(`/pet/${id}`);
          if (data.deletedCount > 0) {
            toast.success("Pet deleted successfully");
            refetch();
          } else {
            toast.error("Pet not found or already deleted");
          }
        } catch (error) {
          toast.error("Failed to delete pet");
          console.error(error);
        }
      }
    });
  };
  const handleAdopt = async (id) => {
    console.log(id);
    try {
      await axiosSecure.patch(`/pets/${id}/adopt`);
      
      toast.success("Pet marked as adopted!");
      refetch();
    } catch (error) {
      toast.error("Failed to mark as adopted.");
      console.error(error);
    }
  };

  if (isLoading) return <div className="text-center py-8">Loading pets...</div>;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-6">Manage All Pets</h2>
      <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Image
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Age
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Location
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Category
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Added On
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {allPets.map((pet) => (
              <tr key={pet._id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex-shrink-0 h-10 w-10">
                    <img
                      className="h-10 w-10 rounded-full object-cover"
                      src={pet.image || "https://via.placeholder.com/150"}
                      alt={pet.name}
                    />
                  </div>
                </td>

                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {pet.name}
                  </div>
                  <div className="text-sm text-gray-500">
                    {pet.shortDescription}
                  </div>
                </td>

                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {pet.age} {pet.age > 1 ? "years" : "year"}
                </td>

                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {pet.location}
                </td>

                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      pet.category.value === "dog"
                        ? "bg-blue-100 text-blue-800"
                        : pet.category.value === "cat"
                        ? "bg-purple-100 text-purple-800"
                        : "bg-green-100 text-green-800"
                    }`}
                  >
                    {pet.category.label}
                  </span>
                </td>

                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      pet.adopted
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {pet.adopted ? "Adopted" : "Available"}
                  </span>
                </td>

                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {format(new Date(pet.created_at), "MMM d, yyyy")}
                </td>

                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    <Link
                      to={`/updatePet/${pet._id}`}
                      className="text-yellow-600 cursor-pointer hover:text-yellow-900"
                      title="Edit"
                    >
                      <FaEdit className="inline" />
                    </Link>
                    <button
                      onClick={() => handleDeletePet(pet._id)}
                      className="text-red-600 cursor-pointer hover:text-red-900"
                      title="Delete"
                    >
                      <FaTrash className="inline" />
                    </button>
                    {!pet.adopted ? (
                      <button
                        onClick={() => handleAdopt(pet._id)}
                        className="px-3 py-1 rounded-md text-sm font-semibold shadow-sm cursor-pointer flex items-center gap-1 bg-green-500 text-white hover:bg-green-600"
                      >
                        <FaCheck />
                        Mark as Adopted
                      </button>
                    ) : (
                      <button
                        className="px-3 py-1 rounded-md text-sm font-semibold shadow-sm cursor-default flex items-center gap-1 bg-green-100 text-green-700"
                        disabled
                      >
                        <FaCheck className="text-green-600" />
                        Adopted
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllPets;
