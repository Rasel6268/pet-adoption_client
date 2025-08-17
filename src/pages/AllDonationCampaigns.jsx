import React from "react";
import DonationCampaigns from "../components/DonationCampaigns";
import UseAxiosSecure from "../hooks/UseAxiosSecure";
import { ClipLoader } from "react-spinners";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useInView } from "react-intersection-observer";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { isDark } from "../hooks/isDark";

const AllDonationCampaigns = () => {
  const AxiosSecure = UseAxiosSecure();
  const { ref, inView } = useInView();
  const { isDarkMode } = isDark();

  const {
    data,
    isLoading,
    fetchNextPage,
    hasNextPage,
    isError,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["allCampaign"],
    queryFn: async ({ pageParam = 1 }) => {
      const res = await AxiosSecure.get(`/allcampaign?page=${pageParam}&limit=8`);
      return res.data;
    },
    getNextPageParam: (lastPage, allPages) => {
      return lastPage.length === 8 ? allPages.length + 1 : undefined;
    },
  });

  const campaigns = data?.pages.flat() || [];

  React.useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage]);

  const bgColor = isDarkMode ? "bg-gray-900" : "bg-gray-50";
  const textColor = isDarkMode ? "text-gray-100" : "text-gray-900";
  const cardBg = isDarkMode ? "bg-gray-800" : "bg-white";

  return (
    <div className={`min-h-screen py-12 px-4 sm:px-6 lg:px-8 ${bgColor}`}>
      <div className="max-w-7xl mx-auto">
        <h1 className={`text-3xl font-bold mb-8 text-center ${textColor}`}>
          Donation Campaigns
        </h1>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, index) => (
              <div key={index} className={`${cardBg} rounded-xl shadow-md p-5`}>
                <Skeleton height={192} className="w-full mb-4 rounded" />
                <Skeleton height={24} width="60%" className="mb-2 rounded" />
                <Skeleton height={16} width="40%" className="mb-2 rounded" />
                <Skeleton height={8} width="100%" className="mb-2 rounded" />
                <Skeleton height={8} width="90%" className="mb-2 rounded" />
                <Skeleton height={32} width="100%" className="rounded mt-4" />
              </div>
            ))}
          </div>
        ) : isError ? (
          <p className="text-red-500 text-center">Failed to load campaigns.</p>
        ) : (
          <>
            {campaigns.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {campaigns.map((campaign) => (
                  <DonationCampaigns key={campaign._id} campaign={campaign} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-gray-400 text-5xl mb-4">🐾</div>
                <h3 className={`text-lg font-medium ${textColor}`}>No campaigns found</h3>
                <p className="text-gray-500 mt-1">
                  Try again later or check your filters.
                </p>
              </div>
            )}
          </>
        )}

        <div ref={ref} className="flex justify-center items-center mt-6 h-12">
          {isFetchingNextPage && <ClipLoader color="#3B82F6" size={30} />}
          {!hasNextPage && !isLoading && campaigns.length > 0 && (
            <p className="text-gray-400">No more campaigns to load</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AllDonationCampaigns;
