import React from "react";
import { Link } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { ClipLoader } from "react-spinners";
import { toast } from "react-toastify";
import { useAuth } from "../../hooks/UseAuth";
import UseAxiosSecure from "../../hooks/UseAxiosSecure";
import Swal from "sweetalert2";

const AllDonationCampaign = () => {
  const { user, loader } = useAuth();
  const AxiosSecure = UseAxiosSecure();

  const {
    data: allCampaign = [],
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["allCampaign"],
    queryFn: async () => {
      const res = await AxiosSecure.get('/all_donation_campaign');
      return res.data;
    },
  });

  const togglePauseCampaign = async (id, currentStatus) => {
    const newStatus = currentStatus === "unpaused" ? "paused" : "unpaused";
    try {
      const res = await AxiosSecure.patch(`/update_campaign_status/${id}`, {
        status: newStatus,
      });

      if (res.data.modifiedCount > 0) {
        toast.success(
          `Campaign ${newStatus === "paused" ? "paused" : "resumed"} successfully`
        );
        refetch();
      } else {
        toast.info("No change made to the campaign status.");
      }
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  const handleDeleteCampaign = async (id) => {
  // SweetAlert2 confirmation dialog
  const result = await Swal.fire({
    title: 'Are you sure?',
    text: "You won't be able to revert this!",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Yes, delete it!'
  });

  if (!result.isConfirmed) return; // Exit if user cancels

  try {
    const res = await AxiosSecure.delete(`/delete_campaign/${id}`);
    
    if (res.data.deletedCount > 0) {
      // Success notification
      await Swal.fire(
        'Deleted!',
        'Campaign deleted successfully.',
        'success'
      );
      refetch();
    } else {
      await Swal.fire(
        'Not Deleted',
        'No campaign was deleted.',
        'info'
      );
    }
  } catch (error) {
    await Swal.fire(
      'Error!',
      'Failed to delete campaign.',
      'error'
    );
  }
};

  if (isLoading || loader) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <ClipLoader color="#3B82F6" size={50} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-800">
            My Donation Campaigns
          </h1>
          <Link
            to="/create-donation"
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            + Create New Campaign
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden border border-gray-200">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Pet Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Target Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Progress
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {allCampaign.map((campaign) => (
                  <tr key={campaign._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <img
                          className="h-10 w-10 rounded-full object-cover"
                          src={campaign.imageUrl}
                          alt={campaign.petName}
                        />
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {campaign.petName}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      ${campaign.maxDonation}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div
                          className={`h-2.5 rounded-full ${
                            campaign.donatedAmount / campaign.maxDonation >= 1
                              ? "bg-green-500"
                              : "bg-blue-500"
                          }`}
                          style={{
                            width: `${Math.min(
                              100,
                              (campaign.donatedAmount / campaign.maxDonation) *
                                100
                            )}%`,
                          }}
                        ></div>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        ${campaign.donatedAmount} of ${campaign.maxDonation} raised
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          campaign.status === "unpaused"
                            ? "bg-green-100 text-green-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end space-x-2">
                        <button
                          onClick={() => togglePauseCampaign(campaign._id, campaign.status)}
                          className={`px-3 py-1 rounded-md cursor-pointer text-xs ${
                            campaign.status === "unpaused"
                              ? "bg-yellow-500 hover:bg-yellow-600"
                              : "bg-green-500 hover:bg-green-600"
                          } text-white`}
                        >
                          {campaign.status === "unpaused" ? "Pause" : "Resume"}
                        </button>
                        <Link
                          to={`/edit_campaign/${campaign._id}`}
                          className="px-3 py-1 cursor-pointer bg-blue-500 hover:bg-blue-600 text-white rounded-md text-xs"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDeleteCampaign(campaign._id)}
                          className="px-3 py-1 cursor-pointer bg-red-500 hover:bg-red-600 text-white rounded-md text-xs"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllDonationCampaign;
