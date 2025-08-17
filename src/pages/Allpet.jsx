import React, { useState, useEffect } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import UseAxios from "../hooks/UseAxios";
import { ClipLoader } from "react-spinners";
import { Link } from "react-router";
import { FaPaw, FaMapMarkerAlt } from "react-icons/fa";
import { useInView } from "react-intersection-observer";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { isDark } from "../hooks/isDark"; // custom hook

const PetCard = () => {
  const axiosInstance = UseAxios();
  const { isDarkMode } = isDark(); // get dark mode
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const { ref, inView } = useInView();

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    refetch,
    isError,
  } = useInfiniteQuery({
    queryKey: ["allpets", search, category],
    queryFn: async ({ pageParam = 1 }) => {
      const res = await axiosInstance.get(
        `/not_adoptpet?search=${search}&category=${category}&page=${pageParam}&limit=6`
      );
      return res.data;
    },
    getNextPageParam: (lastPage) => {
      return lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined;
    },
    keepPreviousData: true,
  });

  useEffect(() => {
    if (inView && hasNextPage) fetchNextPage();
  }, [inView, hasNextPage, fetchNextPage]);

  const allPets = data?.pages.flatMap((page) => page.data) || [];

  return (
    <div className={`${isDarkMode ? "bg-gray-900" : "bg-gray-50"} py-12 px-4 sm:px-6 lg:px-8`}>
      <div className="max-w-7xl mx-auto">
        <h1 className={`${isDarkMode ? "text-white" : "text-gray-900"} text-3xl font-bold mb-8 text-center`}>
          Meet Our Furry Friends
        </h1>

        {/* Filters */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <input
            type="text"
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onBlur={() => refetch()}
            className={`w-full md:w-1/2 px-4 py-2 rounded-md border ${
              isDarkMode ? "border-gray-700 bg-gray-800 text-white placeholder-gray-400" : "border-gray-300 bg-white text-gray-900 placeholder-gray-500"
            }`}
          />
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              refetch();
            }}
            className={`w-full md:w-1/3 px-4 py-2 rounded-md border ${
              isDarkMode ? "border-gray-700 bg-gray-800 text-white" : "border-gray-300 bg-white text-gray-900"
            }`}
          >
            <option value="">All Categories</option>
            <option value="dog">Dog</option>
            <option value="cat">Cat</option>
            <option value="bird">Bird</option>
            <option value="rabbit">Rabbit</option>
          </select>
        </div>

        {/* Pet Cards */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, idx) => (
              <div key={idx} className="rounded-xl shadow-md hover:shadow-xl transition-all duration-300">
                <Skeleton height={250} className="w-full rounded-t-xl" />
                <div className="p-6">
                  <Skeleton width="60%" height={24} className="mb-2" />
                  <Skeleton width="40%" height={16} className="mb-2" />
                  <Skeleton count={2} height={14} className="mb-4" />
                  <Skeleton width={100} height={36} borderRadius={6} />
                </div>
              </div>
            ))}
          </div>
        ) : isError ? (
          <p className="text-red-500 text-center">Failed to load pets.</p>
        ) : (
          <>
            {allPets.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {allPets.map((pet) => (
                  <div
                    key={pet._id}
                    className={`rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border ${
                      isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"
                    }`}
                  >
                    <div className="relative">
                      <img
                        className="w-full h-64 object-cover rounded-t-xl"
                        src={pet.image}
                        alt={pet.name}
                      />
                      {pet.adopted && (
                        <div className="absolute top-3 left-3 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                          Adopted
                        </div>
                      )}
                    </div>
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-2">
                        <h2 className={`${isDarkMode ? "text-white" : "text-gray-900"} text-xl font-bold`}>
                          {pet.name}
                        </h2>
                        <span className={`text-sm flex items-center ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
                          <FaPaw className="mr-1" /> {pet.age} yrs
                        </span>
                      </div>
                      <div className={`text-sm flex items-center mb-4 ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
                        <FaMapMarkerAlt className="mr-1" />
                        {pet.location}
                      </div>
                      <p className={`${isDarkMode ? "text-gray-200" : "text-gray-700"} mb-4 line-clamp-2`}>
                        {pet.shortDescription}
                      </p>
                      <Link
                        to={`/pet_details/${pet._id}`}
                        className="py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                      >
                        See Details
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-5xl mb-4">{isDarkMode ? "🌙" : "🐾"}</div>
                <h3 className={`${isDarkMode ? "text-white" : "text-gray-900"} text-lg font-medium`}>No pets found</h3>
                <p className={`${isDarkMode ? "text-gray-400" : "text-gray-500"} mt-1`}>
                  Try different filters or search keywords.
                </p>
              </div>
            )}
          </>
        )}

        {/* Infinite scroll loader */}
        <div ref={ref} className="flex justify-center items-center mt-6 h-12">
          {isFetchingNextPage && <ClipLoader color="#3B82F6" size={30} />}
          {!hasNextPage && !isLoading && allPets.length > 0 && (
            <p className={`${isDarkMode ? "text-gray-400" : "text-gray-400"}`}>No more pets to load</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default PetCard;
