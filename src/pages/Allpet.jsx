import React, { useState, useEffect } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import UseAxios from "../hooks/UseAxios";
import { ClipLoader } from "react-spinners";
import { Link } from "react-router";
import { FaPaw, FaMapMarkerAlt } from "react-icons/fa";
import { useInView } from "react-intersection-observer";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const PetCard = () => {
  const axiosInstance = UseAxios();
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
        `/not_adoptpet?search=${search}&category=${category}&page=${pageParam}&limit=8`
      );
      return res.data;
    },
    getNextPageParam: (lastPage, pages) => {
      if (lastPage.page < lastPage.totalPages) {
        return lastPage.page + 1;
      }
      return undefined;
    },
    keepPreviousData: true,
  });

  useEffect(() => {
    if (inView && hasNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, fetchNextPage]);

  const allPets = data?.pages.flatMap((page) => page.data) || [];

  return (
    <div className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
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
            className="w-full md:w-1/2 px-4 py-2 border border-gray-300 rounded-md"
          />
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              refetch();
            }}
            className="w-full md:w-1/3 px-4 py-2 border border-gray-300 rounded-md"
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[...Array(6)].map((_, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300">
                <div className="relative">
                  <Skeleton height={250} className="w-full rounded-t-xl" />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <Skeleton width={120} height={24} />
                    <div className="flex items-center">
                      <Skeleton
                        circle
                        width={16}
                        height={16}
                        className="mr-1"
                      />
                      <Skeleton width={40} height={16} />
                    </div>
                  </div>
                  <div className="flex items-center mb-4">
                    <Skeleton circle width={16} height={16} className="mr-1" />
                    <Skeleton width={100} height={16} />
                  </div>
                  <Skeleton count={2} height={14} className="mb-4" />
                  <Skeleton width={100} height={36} borderRadius={6} />
                </div>
              </div>
            ))}
          </div>
        ) : isError ? (
          <p className="text-red-500">Failed to load pets.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {allPets.map((pet) => (
              <div
                key={pet._id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div className="relative">
                  <img
                    className="w-full h-64 object-cover"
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
                    <h2 className="text-xl font-bold text-gray-900">
                      {pet.name}
                    </h2>
                    <span className="text-sm text-gray-600 flex items-center">
                      <FaPaw className="mr-1" /> {pet.age} yrs
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 flex items-center mb-4">
                    <FaMapMarkerAlt className="mr-1" />
                    {pet.location}
                  </div>
                  <p className="text-gray-700 mb-4 line-clamp-2">
                    {pet.shortDescription}
                  </p>
                  <Link
                    to={`/pet_details/${pet._id}`}
                    className="py-2 px-4 bg-blue-600 text-white rounded-md"
                  >
                    See Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Observer sentinel */}
        <div ref={ref} className="flex justify-center items-center mt-6 h-12">
          {isFetchingNextPage && <ClipLoader color="#3B82F6" size={30} />}
          {!hasNextPage && !isLoading && allPets.length > 0 && (
            <p className="text-gray-400">No more pets to load</p>
          )}
        </div>

        {allPets.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-5xl mb-4">🐾</div>
            <h3 className="text-lg font-medium text-gray-900">No pets found</h3>
            <p className="text-gray-500 mt-1">
              Try different filters or search keywords.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PetCard;
